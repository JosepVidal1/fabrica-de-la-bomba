// Las cajas de petardos: obstáculos para esconderse y cortar lanzamientos
import * as THREE from "three";

// Dónde va cada caja: [ángulo en grados, distancia al centro en metros].
// Están fijas (no al azar) para que todos los jugadores vean el mismo escenario.
// Ninguna está en 0° ni en 180°, porque ahí están las rampas.
const POSICIONES = [[45, 7], [70, 11], [135, 8], [160, 11], [225, 7.5], [250, 11], [315, 8.5], [340, 11]];

export function crearCajas(escena: THREE.Scene): void {
  const geometria = new THREE.BoxGeometry(1.2, 1.2, 1.2); // más bajas que el salto (1,5 m): se pueden saltar
  const material = new THREE.MeshStandardMaterial({ color: 0x3f7cac, roughness: 0.7 });

  for (const [grados, distancia] of POSICIONES) {
    const angulo = THREE.MathUtils.degToRad(grados); // de grados a radianes
    const caja = new THREE.Mesh(geometria, material);
    caja.position.set(Math.cos(angulo) * distancia, 0.6, Math.sin(angulo) * distancia);
    caja.rotation.y = angulo; // cada una un poco girada: parece más natural
    caja.castShadow = true;
    caja.receiveShadow = true;
    caja.userData.colision = true; // choca: para esconderse o saltarla
    escena.add(caja);
  }
}
