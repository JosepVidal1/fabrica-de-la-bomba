// El robot: su propio esqueleto, su color y sus animaciones
import * as THREE from "three";
import { GLTFLoader, type GLTF } from "three/addons/loaders/GLTFLoader.js";
import * as SkeletonUtils from "three/addons/utils/SkeletonUtils.js";

// Carga el modelo UNA vez; cada robot hará su propia copia
export function cargarModelo(): Promise<GLTF> {
  return new GLTFLoader().loadAsync("modelos/robot.glb");
}

export class Personaje {
  readonly cuerpo: THREE.Object3D;
  private mezclador: THREE.AnimationMixer;

  constructor(modelo: GLTF) {
    this.cuerpo = SkeletonUtils.clone(modelo.scene); // copia con huesos propios
    this.mezclador = new THREE.AnimationMixer(this.cuerpo);
    const reposo = THREE.AnimationClip.findByName(modelo.animations, "Idle");
    if (!reposo) throw new Error("El robot no trae la animación Idle");
    this.mezclador.clipAction(reposo).play();
  }

  // Avanza la animación el tiempo que ha pasado
  actualizar(dt: number): void {
    this.mezclador.update(dt);
  }
}
