// El mundo físico: lo que CHOCA. Lo que se VE está en src/mundo.
import RAPIER from "@dimforge/rapier3d-compat";
import * as THREE from "three";

// Junta todas las mallas marcadas con "colision" en UNA sola forma de triángulos
export async function crearMundoFisico(escena: THREE.Scene): Promise<RAPIER.World> {
  await RAPIER.init(); // Rapier viene en WebAssembly: hay que arrancarlo antes de usarlo
  const mundo = new RAPIER.World({ x: 0, y: 0, z: 0 }); // sin gravedad: la del robot la pone control.ts

  const vertices: number[] = [];
  const triangulos: number[] = [];
  escena.updateMatrixWorld(true); // cada pieza, en su sitio de verdad
  escena.traverse((objeto) => {
    if (!(objeto instanceof THREE.Mesh) || !objeto.userData.colision) return;
    const forma = objeto.geometry.clone().applyMatrix4(objeto.matrixWorld);
    const primero = vertices.length / 3; // los vértices de esta pieza empiezan aquí
    vertices.push(...forma.attributes.position.array);
    const orden = forma.index?.array ?? [...Array(forma.attributes.position.count).keys()];
    for (const i of orden) triangulos.push(primero + i);
  });

  const colisionador = RAPIER.ColliderDesc.trimesh(new Float32Array(vertices), new Uint32Array(triangulos));
  mundo.createCollider(colisionador);
  return mundo;
}
