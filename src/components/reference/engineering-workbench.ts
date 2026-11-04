import * as THREE from "three";

/** Procedural bench illustration, not a reconstruction of experimental hardware. */
export function addEngineeringWorkbench(model:THREE.Group) {
  const charcoal=new THREE.MeshStandardMaterial({color:0x202024,roughness:.72,metalness:.2});
  const metal=new THREE.MeshStandardMaterial({color:0x92949a,roughness:.45,metalness:.7});
  const pcb=new THREE.MeshStandardMaterial({color:0x245143,roughness:.7});
  const signal=new THREE.MeshStandardMaterial({color:0xffb6c4,roughness:.6});
  const rubber=new THREE.MeshStandardMaterial({color:0x18181c,roughness:.9});
  const drone=new THREE.Group();drone.name="bench-drone";drone.position.set(3.5,8.69,5.1);
  const mesh=(geometry:THREE.BufferGeometry,material:THREE.Material,x:number,y:number,z:number)=>{const m=new THREE.Mesh(geometry,material);m.position.set(x,y,z);drone.add(m);return m;};
  mesh(new THREE.BoxGeometry(.85,.09,.65),charcoal,0,0,0);
  mesh(new THREE.BoxGeometry(.42,.04,.34),pcb,0,.085,0);
  mesh(new THREE.BoxGeometry(.16,.045,.16),charcoal,0,.125,0);
  mesh(new THREE.BoxGeometry(.32,.012,.035),signal,0,.14,.19);
  const motorGeometry=new THREE.CylinderGeometry(.14,.14,.16,12);
  const propGeometry=new THREE.BoxGeometry(.8,.025,.085);
  for(const x of [-.72,.72])for(const z of [-.72,.72]){
    const arm=new THREE.Mesh(new THREE.CylinderGeometry(.055,.055,Math.hypot(x,z),8),charcoal);arm.position.set(x/2,0,z/2);arm.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(x,0,z).normalize());drone.add(arm);
    mesh(motorGeometry,metal,x,.065,z);
    const prop=mesh(propGeometry,charcoal,x,.165,z);prop.rotation.y=x*z>0?.35:-.35;
    mesh(new THREE.CylinderGeometry(.06,.06,.20,8),rubber,x,-.15,z);
  }
  const plug=mesh(new THREE.BoxGeometry(.16,.075,.12),metal,.2,.10,.25);
  model.add(drone);
  model.updateMatrixWorld(true);
  const cableStart=plug.position.clone().add(drone.position).add(new THREE.Vector3(0,0,.07));
  const cableEnd=new THREE.Vector3(.5,8.49,5.45);
  const curve=new THREE.CatmullRomCurve3([cableStart,new THREE.Vector3(3.5,8.49,5.8),new THREE.Vector3(2.9,8.49,5.95),new THREE.Vector3(1.5,8.49,5.7),cableEnd]);
  const cable=new THREE.Mesh(new THREE.TubeGeometry(curve,48,.025,6,false),rubber);cable.name="drone-usb-cable";model.add(cable);
  const usb=new THREE.Mesh(new THREE.BoxGeometry(.18,.07,.13),metal);usb.position.copy(cableEnd);model.add(usb);
  const hub=new THREE.Mesh(new THREE.BoxGeometry(.45,.10,.24),charcoal);hub.position.set(.48,8.49,5.55);model.add(hub);

  return () => {};
}
