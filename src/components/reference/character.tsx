"use client";

// Model, lighting and scroll choreography adapted from the reference's MIT source.
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import { HDRLoader } from "three/addons/loaders/HDRLoader.js";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { setCharTimeline } from "./gsap-scroll";
import { addEngineeringWorkbench } from "./engineering-workbench";

export default function Character({ onReady, compact = false }: { onReady: () => void; compact?: boolean }) {
  const host = useRef<HTMLDivElement>(null);
  const ready = useRef(onReady);
  useEffect(() => {
    if (!host.current) return;
    const element = host.current;
    let disposed = false,
      frame = 0;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const scene = new THREE.Scene();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: devicePixelRatio < 2,
        powerPreference: "low-power",
      });
    } catch {
      ready.current();
      return;
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    element.appendChild(renderer.domElement);
    const camera = new THREE.PerspectiveCamera(14.5, 1, 0.1, 1000);
    camera.position.set(0, 13.1, 24.7);
    camera.zoom = compact ? 0.95 : 1.1;
    const resize = () => {
      const rect = element.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      renderer.setSize(rect.width, rect.height);
      camera.aspect = rect.width / rect.height;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize);
    const sizeObserver = new ResizeObserver(resize);
    sizeObserver.observe(element);
    const light = new THREE.DirectionalLight(0xffcbd5, 1);
    light.position.set(-0.47, -0.32, -1);
    scene.add(light);
    const screenLight = new THREE.PointLight(0xffb6c4, 0, 100, 3);
    screenLight.position.set(3, 12, 4);
    scene.add(screenLight);
    let env: THREE.DataTexture | undefined;
    let workbenchCleanup: (()=>void) | undefined;
    new HDRLoader().load("/reference/char_enviorment.hdr", (texture) => {
      if (disposed) {
        texture.dispose();
        return;
      }
      env = texture;
      texture.mapping = THREE.EquirectangularReflectionMapping;
      scene.environment = texture;
      scene.environmentIntensity = 0.64;
      scene.environmentRotation.set(5.76, 85.85, 1);
    });
    const draco = new DRACOLoader();
    draco.setDecoderPath("/reference/draco/");
    draco.setDecoderConfig({ type: "wasm" });
    const loader = new GLTFLoader().setDRACOLoader(draco);
    const context = gsap.context(
      () => {},
      element.closest(".reference-portfolio")!,
    );
    let model: THREE.Group | null = null,
      mixer: THREE.AnimationMixer | undefined,
      head: THREE.Object3D | undefined;
    let hoverCleanup: (() => void) | undefined;
    let pointer = { x: 0, y: 0 },
      hasPointer = false;
    let robotRoot: THREE.Object3D | undefined,
      hips: THREE.Bone | undefined,
      seated = 0,
      robotScale = 1;
    const poseRest: {node:THREE.Object3D;position:THREE.Vector3;quaternion:THREE.Quaternion;scale:THREE.Vector3}[] = [];
    const heroPosition = new THREE.Vector3(),
      seatTarget = new THREE.Vector3(0, 6.6, 1.55);
    const headRest = new THREE.Quaternion(),
      headSmoothed = new THREE.Quaternion();
    const arms: {upper:THREE.Bone;lower:THREE.Bone;palm:THREE.Object3D;side:number;fingers:{bone:THREE.Object3D;rest:THREE.Quaternion}[];palms:{bone:THREE.Object3D;tip:THREE.Object3D;spread:number}[]}[]=[];
    const grippers:{arm:(typeof arms)[number];forearm:THREE.Mesh;hand:THREE.Group;fingers:THREE.Group[]}[]=[];
    const gripperA=new THREE.Vector3(),gripperB=new THREE.Vector3(),gripperDir=new THREE.Vector3(),gripperQ=new THREE.Quaternion(),gripperUp=new THREE.Vector3(0,1,0),gripperForward=new THREE.Vector3(0,0,1);
    const armStart=new THREE.Vector3(),elbowPoint=new THREE.Vector3(),palmPoint=new THREE.Vector3(),handTarget=new THREE.Vector3(),armAxis=new THREE.Vector3(),armPole=new THREE.Vector3(),armTmp=new THREE.Vector3(),fingerQ=new THREE.Quaternion();
    const legs: {upper:THREE.Bone;lower:THREE.Bone;end:THREE.Object3D;foot?:THREE.Bone}[]=[];
    const jointA=new THREE.Vector3(),jointB=new THREE.Vector3(),jointDir=new THREE.Vector3(),jointQ=new THREE.Quaternion(),jointDelta=new THREE.Quaternion(),jointParent=new THREE.Quaternion();
    function alignJoint(bone:THREE.Object3D,end:THREE.Object3D,direction:THREE.Vector3,weight:number){
      bone.getWorldPosition(jointA);end.getWorldPosition(jointB);jointDir.copy(jointB).sub(jointA).normalize();
      bone.getWorldQuaternion(jointQ);jointDelta.setFromUnitVectors(jointDir,direction).multiply(jointQ);
      bone.parent!.getWorldQuaternion(jointParent).invert();jointParent.multiply(jointDelta);
      bone.quaternion.slerp(jointParent,weight);bone.updateWorldMatrix(false,true);
    }
    const raycaster = new THREE.Raycaster(),
      plane = new THREE.Plane(),
      ndc = new THREE.Vector2();
    const headPosition = new THREE.Vector3(),
      target = new THREE.Vector3(),
      normal = new THREE.Vector3(),
      planePoint = new THREE.Vector3(),
      dir = new THREE.Vector3(),
      forward = new THREE.Vector3(),
      hipPosition = new THREE.Vector3();
    const bodyQ = new THREE.Quaternion(),
      parentQ = new THREE.Quaternion(),
      neutralQ = new THREE.Quaternion(),
      deltaQ = new THREE.Quaternion(),
      desiredQ = new THREE.Quaternion();
    const onPointer = (e: MouseEvent) => {
      const rect = element.getBoundingClientRect();
      pointer = {
        x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
        y: 1 - ((e.clientY - rect.top) / rect.height) * 2,
      };
      hasPointer = true;
    };
    window.addEventListener("mousemove", onPointer, { passive: true });
    Promise.all([
      loader.loadAsync("/reference/character.glb"),
      new GLTFLoader().loadAsync("/reference/robot.glb"),
    ])
      .then(async ([deskAsset, robotAsset]) => {
        if (disposed) {
          draco.dispose();
          return;
        }
        model = new THREE.Group();
        // Retain the reference's workstation, remove its human rig entirely.
        for (const object of [...deskAsset.scene.children]) {
          if (!object.name.startsWith("metarig")) model.add(object);
        }
        const robot = robotAsset.scene;
        robot.name = "portfolio-robot";
        robot.updateMatrixWorld(true);
        let headMesh: THREE.Mesh | undefined;
        robot.traverse((object) => {
          if (object instanceof THREE.Mesh && object.name.startsWith("Head"))
            headMesh = object;
        });
        const bounds = new THREE.Box3().setFromObject(headMesh || robot);
        const size = bounds.getSize(new THREE.Vector3());
        const center = bounds.getCenter(new THREE.Vector3());
        const scale = 3.3 / size.x;
        robotScale = scale;
        robot.scale.setScalar(scale);
        robot.position.set(
          -center.x * scale,
          13.7 - center.y * scale,
          -center.z * scale,
        );
        // Lower the desk to suit this robot's shorter torso; keep the desk feet on the floor.
        const deskDrop = 0.6;
        for (const name of ["Plane002", "Plane004", "screenlight", "Keyboard"]) {
          const part = model.getObjectByName(name);
          if(part) part.position.y -= deskDrop;
        }
        const deskLegs = model.getObjectByName("Plane003");
        if(deskLegs){deskLegs.position.y -= deskDrop;deskLegs.scale.y *= (6.1428-deskDrop)/6.1428;}
        const keyboard = model.getObjectByName("Keyboard");
        if(keyboard) keyboard.position.z += 0.15;
        model.add(robot);
        workbenchCleanup = addEngineeringWorkbench(model);
        scene.add(model);
        robotRoot = robot;
        heroPosition.copy(robot.position);
        robot.traverse((o) => {
          if (o instanceof THREE.Bone && o.name.startsWith("Head") && !head)
            head = o;
          if (o instanceof THREE.Bone && o.name === "Hips") hips = o;
        });
        if (head) {
          robot.updateMatrixWorld(true);
          robot.getWorldQuaternion(bodyQ);
          head.getWorldQuaternion(headRest);
          headRest.premultiply(bodyQ.invert());
          headSmoothed.copy(head.quaternion);
        }
        mixer = new THREE.AnimationMixer(robot);
        const idleClip = THREE.AnimationClip.findByName(
          robotAsset.animations,
          "Idle",
        );
        if(!idleClip)throw new Error("Robot idle animation missing");
        mixer.clipAction(idleClip).play();
        const findJoint=(name:string)=>{let result:THREE.Object3D|undefined;robot.traverse(o=>{if(o.name.replace(/[._]/g,"")===name.replace(/[._]/g,""))result=o;});return result;};
        for(const side of ["L","R"]){
          const upper=findJoint(`UpperLeg.${side}`),lower=findJoint(`LowerLeg.${side}`),end=findJoint(`LowerLeg.${side}_end`),foot=findJoint(`Foot.${side}`);
          // End markers are Object3D nodes, not skin-joint Bones in this glTF.
          if(upper instanceof THREE.Bone && lower instanceof THREE.Bone && end)legs.push({upper,lower,end,foot:foot instanceof THREE.Bone ? foot : undefined});
        }
        for(const [sideName,side] of [["L",1],["R",-1]] as const){
          const upper=findJoint(`UpperArm.${sideName}`),lower=findJoint(`LowerArm.${sideName}`),palm=findJoint(`Palm2.${sideName}`);
          if(upper instanceof THREE.Bone && lower instanceof THREE.Bone && palm){
            const fingers=[`Index.${sideName}`,`Middle1.${sideName}`,`Ring1.${sideName}`].map(findJoint).filter((bone):bone is THREE.Object3D=>!!bone).map(bone=>({bone,rest:bone.quaternion.clone()}));
            const palms = [[`Palm1.${sideName}`,`Index2.${sideName}_end`,-.22],[`Palm2.${sideName}`,`Middle2.${sideName}_end`,0],[`Palm3.${sideName}`,`Ring2.${sideName}_end`,.22]].map(([p,t,spread])=>({bone:findJoint(String(p)),tip:findJoint(String(t)),spread:Number(spread)})).filter((p):p is {bone:THREE.Object3D;tip:THREE.Object3D;spread:number}=>!!p.bone&&!!p.tip);
            arms.push({upper,lower,palm,side,fingers,palms});
          }
        }
        // RobotExpressive's skinned hand mesh includes an oversized forearm.
        // Use compact articulated mechanical grippers so keyboard contact is
        // controlled by visible geometry, rather than just a skeleton marker.
        robot.traverse(o=>{if(o instanceof THREE.SkinnedMesh && o.name.startsWith("Hand"))o.visible=false;});
        const metal=new THREE.MeshStandardMaterial({color:0xb9b4b0,metalness:.45,roughness:.5});
        const shell=new THREE.MeshStandardMaterial({color:0xb27b2a,metalness:.2,roughness:.6});
        const signal=new THREE.MeshStandardMaterial({color:0xffb6c4,metalness:.1,roughness:.65});
        for(const arm of arms){
          const forearm=new THREE.Mesh(new THREE.CylinderGeometry(.15,.18,1,8),shell);model.add(forearm);
          const hand=new THREE.Group();hand.name=`mechanical-gripper-${arm.side}`;
          hand.add(new THREE.Mesh(new THREE.BoxGeometry(.66,.16,.36),metal));
          const marker=new THREE.Mesh(new THREE.BoxGeometry(.45,.018,.075),signal);marker.position.set(0,.09,-.04);hand.add(marker);
          const fingers:THREE.Group[]=[];
          for(let i=0;i<3;i++){
            const finger=new THREE.Group();finger.position.set((i-1)*.22,-.08,.14);
            const link=new THREE.Mesh(new THREE.BoxGeometry(.12,.07,.52),metal);link.position.z=.26;finger.add(link);
            const pad=new THREE.Mesh(new THREE.BoxGeometry(.135,.045,.15),shell);pad.position.set(0,-.04,.43);finger.add(pad);
            hand.add(finger);fingers.push(finger);
          }
          model.add(hand);grippers.push({arm,forearm,hand,fingers});
        }
        // Some rig channels have no Idle track. Restore their authored transforms
        // before evaluating the mixer so the typing pose never leaks into the hero.
        robot.traverse(node=>{if(node instanceof THREE.Bone || node.name.endsWith("_end")) poseRest.push({node,position:node.position.clone(),quaternion:node.quaternion.clone(),scale:node.scale.clone()});});
        element.dataset.typingArms = String(arms.length);
        element.dataset.seatedLegs = String(legs.length);
        // The robot rig uses different local bone axes; keep its authored head pose.
        if (reduced) {
          mixer.update(0);
          mixer.timeScale = 0;
        }
        if (!reduced && !compact)
          context.add(() => {
            setCharTimeline(model, camera);
            ScrollTrigger.create({
              trigger: ".reference-portfolio .about-section",
              start: "top top",
              end: "bottom top",
              scrub: true,
              onUpdate: (self) => {
                seated = THREE.MathUtils.smoothstep(self.progress, 0.1, 0.8);
              },
            });
            gsap.to(".reference-portfolio .character-rim", {
              y: "55%",
              opacity: 1,
              duration: 1,
            });
          });
        else
          model.children
            .filter((o) => o.name === "Plane004" || o.name === "screenlight")
            .forEach((o) => (o.visible = false));
        await renderer.compileAsync(scene, camera);
        if (disposed) return;
        ready.current();
        ScrollTrigger.refresh();
      })
      .catch(() => ready.current());

    // Use the actual section boundary rather than a one-shot timeline. This
    // remains correct after resizing, history restoration and accordion reflow.
    const introductionEnd = element.closest(".reference-portfolio")?.querySelector(".whatIDO");
    const clock = new THREE.Clock();
    const render = () => {
      if (disposed) return;
      frame = requestAnimationFrame(render);
      const boundary = introductionEnd?.getBoundingClientRect().bottom ?? innerHeight;
      const visibility = THREE.MathUtils.clamp(
        (boundary / innerHeight - 0.7) / 0.3,
        0,
        1,
      );
      element.style.opacity = String(visibility);
      element.style.visibility = visibility === 0 ? "hidden" : "visible";
      element.style.clipPath = `inset(0 0 ${Math.max(0, innerHeight - boundary)}px 0)`;
      if (document.hidden || visibility === 0) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      for(const rest of poseRest){rest.node.position.copy(rest.position);rest.node.quaternion.copy(rest.quaternion);rest.node.scale.copy(rest.scale);}
      if (mixer) mixer.update(dt);
      if(robotRoot){robotRoot.scale.setScalar(robotScale * THREE.MathUtils.lerp(1,1.5,seated));if(head)head.scale.multiplyScalar(THREE.MathUtils.lerp(1,.8,seated));robotRoot.updateWorldMatrix(true,true);}
      if(robotRoot&&model&&seated>0){
        robotRoot.getWorldQuaternion(bodyQ);
        for(const leg of legs){
          alignJoint(leg.upper,leg.lower,dir.set(0,-.12,1).normalize().applyQuaternion(bodyQ),seated);
          alignJoint(leg.lower,leg.end,dir.set(0,-1,0).applyQuaternion(bodyQ),seated);
          if(leg.foot&&leg.foot.parent){leg.end.getWorldPosition(jointA);leg.foot.parent.worldToLocal(jointA);leg.foot.position.lerp(jointA,seated);}
        }
      }
      if (robotRoot && model && hips) {
        robotRoot.position.copy(heroPosition);
        model.updateMatrixWorld(true);
        hips.getWorldPosition(hipPosition);
        model.worldToLocal(hipPosition);
        robotRoot.position.addScaledVector(
          dir.copy(seatTarget).sub(hipPosition),
          seated,
        );
        model.updateMatrixWorld(true);
      }
      if(robotRoot && model && seated>0){
        for(const arm of arms){
          // Analytic two-link IK with an outward/upward elbow pole. Hands stay
          // above the key surface rather than passing through the desktop.
          const tap=reduced?0:Math.sin(clock.elapsedTime*8+arm.side*1.7);
          handTarget.set(arm.side*.85,9.08+Math.max(0,tap)*.035,3.75+Math.sin(clock.elapsedTime*1.5+arm.side)*.035);
          model.localToWorld(handTarget);
          arm.upper.getWorldPosition(armStart);arm.lower.getWorldPosition(elbowPoint);arm.palm.getWorldPosition(palmPoint);
          const upperLength=armStart.distanceTo(elbowPoint),lowerLength=elbowPoint.distanceTo(palmPoint);
          armAxis.copy(handTarget).sub(armStart);const distance=THREE.MathUtils.clamp(armAxis.length(),Math.abs(upperLength-lowerLength)+.01,upperLength+lowerLength-.01);armAxis.normalize();
          const along=(upperLength*upperLength-lowerLength*lowerLength+distance*distance)/(2*distance);
          robotRoot.getWorldQuaternion(bodyQ);
          armPole.set(arm.side*1.0,-.35,-.5).applyQuaternion(bodyQ);armPole.addScaledVector(armAxis,-armPole.dot(armAxis)).normalize();
          elbowPoint.copy(armStart).addScaledVector(armAxis,along).addScaledVector(armPole,Math.sqrt(Math.max(0,upperLength*upperLength-along*along)));
          alignJoint(arm.upper,arm.lower,armTmp.copy(elbowPoint).sub(armStart).normalize(),seated);
          arm.lower.getWorldPosition(palmPoint);
          alignJoint(arm.lower,arm.palm,armTmp.copy(handTarget).sub(palmPoint).normalize(),seated);
          arm.fingers.forEach(({bone,rest},i)=>{fingerQ.setFromAxisAngle(armTmp.set(0,0,1),reduced?0:Math.max(0,Math.sin(clock.elapsedTime*8+arm.side*1.7+i))*.10);fingerQ.premultiply(rest);bone.quaternion.slerp(fingerQ,seated);});
          for(const finger of arm.palms){
            // Aim each articulated finger across the key bed, with the fingertip
            // above its surface even at the bottom of the typing stroke.
            alignJoint(finger.bone,finger.tip,armTmp.set(finger.spread*arm.side,-.20,1).normalize().applyQuaternion(bodyQ),seated);
          }
        }
      }
      if(model){
        for(const grip of grippers){
          grip.arm.lower.getWorldPosition(gripperA);grip.arm.palm.getWorldPosition(gripperB);model.worldToLocal(gripperA);model.worldToLocal(gripperB);
          gripperDir.copy(gripperB).sub(gripperA);
          grip.forearm.position.copy(gripperA).addScaledVector(gripperDir,.5);grip.forearm.scale.y=gripperDir.length();grip.forearm.quaternion.setFromUnitVectors(gripperUp,gripperDir.normalize());
          grip.hand.position.copy(gripperB);
          gripperQ.setFromUnitVectors(gripperForward,gripperDir);grip.hand.quaternion.copy(gripperQ).slerp(new THREE.Quaternion(),seated);
          grip.fingers.forEach((finger,i)=>{finger.rotation.x=.12+(reduced?0:Math.max(0,Math.sin(clock.elapsedTime*8+grip.arm.side*1.7+i))*.07)*seated;});
        }
      }
      if (head && robotRoot && head.parent && !reduced && hasPointer) {
        head.getWorldPosition(headPosition);
        camera.getWorldDirection(normal);
        planePoint.copy(headPosition).addScaledVector(normal, -3);
        plane.setFromNormalAndCoplanarPoint(normal, planePoint);
        raycaster.setFromCamera(ndc.set(pointer.x, pointer.y), camera);
        if (raycaster.ray.intersectPlane(plane, target)) {
          robotRoot.getWorldQuaternion(bodyQ);
          dir
            .copy(target)
            .sub(headPosition)
            .normalize()
            .applyQuaternion(deltaQ.copy(bodyQ).invert());
          const yaw = THREE.MathUtils.clamp(
            Math.atan2(dir.x, dir.z),
            THREE.MathUtils.lerp(-0.75, -0.45, seated),
            THREE.MathUtils.lerp(0.75, 0.45, seated),
          );
          const pitch = THREE.MathUtils.clamp(
            Math.atan2(dir.y, Math.hypot(dir.x, dir.z)),
            THREE.MathUtils.lerp(-0.3, -0.12, seated),
            THREE.MathUtils.lerp(0.4, 0.25, seated),
          );
          dir
            .set(
              Math.sin(yaw) * Math.cos(pitch),
              Math.sin(pitch),
              Math.cos(yaw) * Math.cos(pitch),
            )
            .applyQuaternion(bodyQ);
          forward.set(0, 0, 1).applyQuaternion(bodyQ);
          deltaQ.setFromUnitVectors(forward, dir);
          head.parent.getWorldQuaternion(parentQ);
          neutralQ.copy(bodyQ).multiply(headRest);
          desiredQ.copy(parentQ).invert().multiply(deltaQ.multiply(neutralQ));
          headSmoothed.slerp(desiredQ, 1 - Math.exp(-14 * dt));
          head.quaternion.copy(headSmoothed);
          element.dataset.lookYaw = yaw.toFixed(3);
          element.dataset.lookPitch = pitch.toFixed(3);
        }
      }
      const screen = model?.getObjectByName("screenlight") as
        | THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>
        | undefined;
      if (screen)
        screenLight.intensity =
          screen.material.opacity > 0.9
            ? screen.material.emissiveIntensity * 20
            : 0;
      renderer.render(scene, camera);
    };
    render();
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      context.revert();
      hoverCleanup?.();
      window.removeEventListener("resize", resize);
      sizeObserver.disconnect();
      window.removeEventListener("mousemove", onPointer);
      mixer?.stopAllAction();
      model?.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          o.geometry.dispose();
          for (const m of Array.isArray(o.material) ? o.material : [o.material])
            m.dispose();
        }
      });
      workbenchCleanup?.();
      env?.dispose();
      draco.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [compact]);
  return (
    <div className="character-container" aria-hidden="true">
      <div className="character-model" ref={host}>
        <div className="character-rim" />
        <div className="character-hover" />
      </div>
    </div>
  );
}
