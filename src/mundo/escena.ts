// La escena: lo mínimo que necesita Three.js para dibujar en 3D
import * as THREE from "three";

export function crearEscena() {
  // 1. El renderer: convierte la escena 3D en la imagen del lienzo
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true; // NUEVO: activar las sombras
  document.body.appendChild(renderer.domElement);

  // 2. La escena: el contenedor de todo lo que se dibuja
  const escena = new THREE.Scene();
  escena.background = new THREE.Color(0x3b2f5c); // violeta de atardecer

  // 3. La cámara: mira desde arriba e inclinada, como a un tablero
  const camara = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 200);
  camara.position.set(0, 22, 18);
  camara.lookAt(0, 0, 0);

  // 4. NUEVO · Luz de relleno: ilumina todo un poco para que nada quede negro
  escena.add(new THREE.HemisphereLight(0xbfd4ff, 0x40384a, 0.6));

  // 5. NUEVO · El sol: rayos paralelos que dan volumen y sombras
  const sol = new THREE.DirectionalLight(0xffffff, 2.2);
  sol.position.set(6, 12, 4);
  sol.castShadow = true;
  escena.add(sol);

  // 6. NUEVO · El suelo: un círculo de 28 m de diámetro, como la plataforma del folio
  const suelo = new THREE.Mesh(
    new THREE.CircleGeometry(14, 64),
    new THREE.MeshStandardMaterial({ color: 0x3a3f58 }),
  );
  suelo.rotation.x = -Math.PI / 2; // el círculo nace de pie: lo tumbamos
  suelo.receiveShadow = true;
  escena.add(suelo);

  // 7. NUEVO · La rejilla redonda: un anillo cada metro, para ver las distancias
  const rejilla = new THREE.PolarGridHelper(14, 8, 14, 64, 0x8890b0, 0x50566e);
  rejilla.position.y = 0.01; // un pelín por encima del suelo para que no parpadee
  escena.add(rejilla);

  return { renderer, escena, camara };
}
