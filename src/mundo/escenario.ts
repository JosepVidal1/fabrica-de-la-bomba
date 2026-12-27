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
  torre.userData.colision = true; // choca: no se puede atravesar
  escena.add(torre);

  // Las 2 rampas: tablas inclinadas que suben del suelo a lo alto de la torre
  const ALTURA = 3; // la altura de la torre
  const DESDE = 2.5; // dónde empieza a subir: el borde de arriba de la torre (m desde el centro)
  const HASTA = 9; // dónde toca el suelo (m desde el centro)
  const recorrido = HASTA - DESDE; // lo que avanza en horizontal
  const largo = Math.hypot(recorrido, ALTURA); // la longitud de la tabla (Pitágoras)
  const inclinacion = Math.atan2(ALTURA, recorrido); // el ángulo de la cuesta

  const geometriaRampa = new THREE.BoxGeometry(largo, 0.3, 2.2); // largo, grosor, ancho
  const materialRampa = new THREE.MeshStandardMaterial({ color: 0xc9a37a, roughness: 0.9 });

  for (const lado of [1, -1]) { // 1 = derecha, -1 = izquierda
    const rampa = new THREE.Mesh(geometriaRampa, materialRampa);
    rampa.position.set(lado * (DESDE + recorrido / 2), ALTURA / 2, 0); // en medio de la cuesta
    rampa.rotation.z = -lado * inclinacion; // inclinada hacia la torre
    rampa.castShadow = true;
    rampa.receiveShadow = true;
    rampa.userData.colision = true; // choca: se puede subir andando
    escena.add(rampa);
  }
}
