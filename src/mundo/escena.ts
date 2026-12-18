// La escena: lo mínimo que necesita Three.js para dibujar en 3D
import * as THREE from "three";

export function crearEscena() {
  // 1. El renderer: convierte la escena 3D en la imagen del lienzo
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  document.body.appendChild(renderer.domElement);

  // 2. La escena: el contenedor de todo lo que se dibuja
  const escena = new THREE.Scene();
  escena.background = new THREE.Color(0x3b2f5c); // violeta de atardecer

  // 3. La cámara: mira desde arriba e inclinada, como a un tablero
  const camara = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 200);
  camara.position.set(0, 14, 12);
  camara.lookAt(0, 0, 0);

  return { renderer, escena, camara };
}
