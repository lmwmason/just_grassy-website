import * as THREE from "three";
import { heightAt } from "./terrain";
export function createTerrain(element: HTMLElement, onReady: () => void) {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    });
  } catch {
    return () => {};
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.setClearColor(0x0b0d10, 0);
  element.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x0b0d10, 11, 24);
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 70);
  camera.position.set(9, 7, 10);
  camera.lookAt(0, 0, 0);
  const geometry = new THREE.PlaneGeometry(13, 10, 85, 65);
  geometry.rotateX(-Math.PI / 2);
  const positions = geometry.attributes.position;
  for (let i = 0; i < positions.count; i++)
    positions.setY(i, heightAt(positions.getX(i), positions.getZ(i)));
  geometry.computeVertexNormals();
  const surface = new THREE.Mesh(
    geometry,
    new THREE.MeshStandardMaterial({
      color: 0x242a23,
      roughness: 0.95,
      metalness: 0.12,
      flatShading: true,
      side: THREE.DoubleSide,
    }),
  );
  scene.add(surface);
  const wire = new THREE.Mesh(
    geometry,
    new THREE.MeshBasicMaterial({
      color: 0x9ba78a,
      wireframe: true,
      transparent: true,
      opacity: 0.25,
    }),
  );
  wire.position.y = 0.005;
  scene.add(wire);
  scene.add(new THREE.AmbientLight(0xd7ddc6, 1.4));
  const light = new THREE.DirectionalLight(0xe1e8ca, 3);
  light.position.set(-4, 9, 3);
  scene.add(light);
  const rotorGeometry = new THREE.TorusGeometry(0.9, 0.012, 5, 90);
  const rotorMaterial = new THREE.MeshBasicMaterial({ color: 0xc2f078 });
  const rotor = new THREE.Mesh(rotorGeometry, rotorMaterial);
  rotor.rotation.x = -Math.PI / 2;
  rotor.position.set(0.4, 2.4, 0);
  scene.add(rotor);
  const lineGeo = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(0.4, 2.4, 0),
    new THREE.Vector3(0.4, heightAt(0.4, 0), 0),
  ]);
  const lineMat = new THREE.LineDashedMaterial({
    color: 0xc2f078,
    dashSize: 0.06,
    gapSize: 0.06,
  });
  const line = new THREE.Line(lineGeo, lineMat);
  line.computeLineDistances();
  scene.add(line);
  let frame = 0,
    visible = true,
    lost = false;
  function render() {
    frame = 0;
    if (!visible || lost) return;
    renderer.render(scene, camera);
  }
  function request() {
    if (!frame) frame = requestAnimationFrame(render);
  }
  function resize() {
    const r = element.getBoundingClientRect();
    renderer.setSize(r.width, r.height);
    camera.aspect = r.width / r.height;
    camera.updateProjectionMatrix();
    request();
  }
  function pointer(e: PointerEvent) {
    const r = element.getBoundingClientRect();
    camera.position.x =
      9 + ((e.clientX - r.left - r.width / 2) / r.width) * 1.1;
    camera.position.z =
      10 + ((e.clientY - r.top - r.height / 2) / r.height) * 0.8;
    camera.lookAt(0, 0, 0);
    request();
  }
  function scroll() {
    const p = Math.min(
      1,
      Math.max(0, -element.getBoundingClientRect().top / window.innerHeight),
    );
    camera.position.y = 7 + p * 2;
    camera.lookAt(0, 0, 0);
    request();
  }
  function contextLost(e: Event) {
    e.preventDefault();
    lost = true;
    element.classList.add("context-lost");
  }
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(element);
  const visibility = new IntersectionObserver((e) => {
    visible = e[0].isIntersecting;
    if (visible) request();
  });
  visibility.observe(element);
  element.addEventListener("pointermove", pointer);
  renderer.domElement.addEventListener("webglcontextlost", contextLost);
  window.addEventListener("scroll", scroll, { passive: true });
  resize();
  onReady();
  return () => {
    cancelAnimationFrame(frame);
    resizeObserver.disconnect();
    visibility.disconnect();
    element.removeEventListener("pointermove", pointer);
    window.removeEventListener("scroll", scroll);
    renderer.domElement.removeEventListener("webglcontextlost", contextLost);
    geometry.dispose();
    rotorGeometry.dispose();
    rotorMaterial.dispose();
    lineGeo.dispose();
    lineMat.dispose();
    (surface.material as THREE.Material).dispose();
    (wire.material as THREE.Material).dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}
