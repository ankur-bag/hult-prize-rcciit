import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

// x, y, d are CSS pixels on screen: centre and diameter
export type Pose = { x: number; y: number; d: number; turn: number; roll: number; rings?: number };

// A black enamel Hult coin, lit pink from one side and blue from the other
export function createCoin(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.z = 10;
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;

  const pink = new THREE.DirectionalLight(0xec2088, 5);
  pink.position.set(-6, 2, 2);
  const blue = new THREE.DirectionalLight(0x12b1e7, 5);
  blue.position.set(6, -1, 2);
  const key = new THREE.DirectionalLight(0xffffff, 1.2);
  key.position.set(1, 4, 6);
  scene.add(pink, blue, key);

  const coin = new THREE.Group();
  scene.add(coin);

  // Body: a disc with a rounded edge, turned from a side profile
  const R = 1.6;
  const H = 0.17;
  const profile = [new THREE.Vector2(0, -H)];
  for (let i = 0; i <= 12; i++) {
    const a = -Math.PI / 2 + (Math.PI * i) / 12;
    profile.push(new THREE.Vector2(R - H + Math.cos(a) * H, Math.sin(a) * H));
  }
  profile.push(new THREE.Vector2(0, H));
  const enamel = new THREE.MeshPhysicalMaterial({ color: 0x141316, metalness: 0.65, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.15 });
  const body = new THREE.Mesh(new THREE.LatheGeometry(profile, 128), enamel);
  body.rotation.x = Math.PI / 2;
  coin.add(body);

  const chrome = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 1, roughness: 0.18, transparent: true });
  for (const side of [1, -1]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(R * 0.82, 0.016, 12, 160), chrome);
    ring.position.z = side * (H + 0.004);
    coin.add(ring);
  }

  // The logo, stamped on both faces
  const texture = new THREE.TextureLoader().load("/logo.webp");
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  const ink = new THREE.MeshStandardMaterial({ map: texture, transparent: true, emissive: 0xffffff, emissiveMap: texture, emissiveIntensity: 0.55, metalness: 0.4, roughness: 0.3 });
  const plane = new THREE.PlaneGeometry(2.05, 2.05 * (1813 / 2972));
  const front = new THREE.Mesh(plane, ink);
  front.position.z = H + 0.012;
  const back = new THREE.Mesh(plane, ink);
  back.position.z = -H - 0.012;
  back.rotation.y = Math.PI;
  coin.add(front, back);

  let w = 0;
  let h = 0;
  return {
    render(pose: Pose, tiltX: number, tiltY: number) {
      if (w !== canvas.clientWidth || h !== canvas.clientHeight) {
        w = canvas.clientWidth;
        h = canvas.clientHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      }
      const px = h / (2 * camera.position.z * Math.tan((camera.fov * Math.PI) / 360)); // pixels per world unit
      coin.position.set((pose.x - w / 2) / px, (h / 2 - pose.y) / px, 0);
      coin.scale.setScalar(pose.d / px / (2 * R));
      coin.rotation.set(tiltX, pose.turn + tiltY, pose.roll);
      chrome.opacity = pose.rings ?? 1;
      chrome.visible = chrome.opacity > 0.01;
      renderer.render(scene, camera);
    },
    dispose() {
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) o.geometry.dispose();
      });
      [enamel, chrome, ink].forEach((m) => m.dispose());
      texture.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}
