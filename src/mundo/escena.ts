// La escena: lo mínimo que necesita Three.js para dibujar en 3D
import * as THREE from "three";

export function crearEscena() {
  // 1. El renderer: convierte la escena 3D en la imagen del lienzo
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true; // activar las sombras
  document.body.appendChild(renderer.domElement);

  // 2. La escena: el contenedor de todo lo que se dibuja
  const escena = new THREE.Scene();

  // 3. La cámara: mira desde arriba e inclinada, como a un tablero
  const camara = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 200);
  camara.position.set(0, 22, 18);
  camara.lookAt(0, 0, 0);

  // 4. Luz de relleno: ilumina todo un poco para que nada quede negro
  escena.add(new THREE.HemisphereLight(0xbfd4ff, 0x40384a, 0.6));

  // 5. El sol: rayos paralelos que dan volumen y sombras
  const sol = new THREE.DirectionalLight(0xffffff, 2.2);
  sol.position.set(6, 12, 4);
  sol.castShadow = true;
  // La "foto de sombras" del sol cubre toda la plataforma (28 m), no solo el centro
  sol.shadow.camera.left = -16;
  sol.shadow.camera.right = 16;
  sol.shadow.camera.top = 16;
  sol.shadow.camera.bottom = -16;
  sol.shadow.mapSize.set(1024, 1024); // la nitidez de la sombra, en píxeles
  escena.add(sol);

  // 6. El suelo: un círculo de 28 m de diámetro, como la plataforma del folio
  const suelo = new THREE.Mesh(
    new THREE.CircleGeometry(14, 64),
    new THREE.MeshStandardMaterial({ color: 0x3a3f58 }),
  );
  suelo.rotation.x = -Math.PI / 2; // el círculo nace de pie: lo tumbamos
  suelo.receiveShadow = true;
  suelo.userData.colision = true; // la física lo convierte en suelo sólido
  escena.add(suelo);

  // 7. La rejilla redonda: un anillo cada metro, para ver las distancias
  const rejilla = new THREE.PolarGridHelper(14, 8, 14, 64, 0x8890b0, 0x50566e);
  rejilla.position.y = 0.01; // un pelín por encima del suelo para que no parpadee
  escena.add(rejilla);

  // 8. El cubo amarillo: flota un poco para que se vea su sombra
  const cubo = new THREE.Mesh(
    new THREE.BoxGeometry(1.5, 1.5, 1.5), // ancho, alto y fondo, en metros
    new THREE.MeshStandardMaterial({ color: 0xffb020, roughness: 0.5 }),
  );
  cubo.position.y = 1.5; // 1,5 m por encima del suelo
  cubo.castShadow = true; // el cubo PROYECTA sombra sobre el suelo
  escena.add(cubo);

  // 9. Si cambia el tamaño de la ventana, la imagen no se deforma
  window.addEventListener("resize", () => {
    camara.aspect = window.innerWidth / window.innerHeight;
    camara.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.render(escena, camara);
  });

  return { renderer, escena, camara, cubo };
}
