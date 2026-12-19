// El escenario de la fábrica: las piezas que hay encima de la plataforma
import * as THREE from "three";

export function crearEscenario(escena: THREE.Scene): void {
  // La torre central: un cilindro de 8 lados, como una chimenea de fábrica
  const torre = new THREE.Mesh(
    new THREE.CylinderGeometry(2.5, 3, 3, 8), // radio arriba, radio abajo, altura, lados
    new THREE.MeshStandardMaterial({ color: 0x6b4f6e, roughness: 0.8, flatShading: true }),
  );
  torre.position.y = 1.5; // la mitad de su altura: así se apoya en el suelo
  torre.castShadow = true;
  torre.receiveShadow = true;
  escena.add(torre);
}
