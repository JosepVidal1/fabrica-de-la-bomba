// El robot: su propio esqueleto, su color y sus animaciones
import * as THREE from "three";
import { GLTFLoader, type GLTF } from "three/addons/loaders/GLTFLoader.js";
import * as SkeletonUtils from "three/addons/utils/SkeletonUtils.js";

const ALTURA_ROBOT = 1.7; // metros, como una persona

// Carga el modelo UNA vez; cada robot hará su propia copia
export function cargarModelo(): Promise<GLTF> {
  return new GLTFLoader().loadAsync("modelos/robot.glb");
}

export class Personaje {
  readonly cuerpo: THREE.Object3D;
  private mezclador: THREE.AnimationMixer;

  constructor(modelo: GLTF, color: THREE.ColorRepresentation) {
    this.cuerpo = SkeletonUtils.clone(modelo.scene); // copia con huesos propios
    this.mezclador = new THREE.AnimationMixer(this.cuerpo);

    // Medir con los huesos colocados: sin esto, la caja sale 100 veces mayor
    this.cuerpo.updateMatrixWorld(true);
    const caja = new THREE.Box3().setFromObject(this.cuerpo);
    const alto = caja.getSize(new THREE.Vector3()).y;
    this.cuerpo.scale.setScalar(ALTURA_ROBOT / alto);
    console.log("El robot medía", alto.toFixed(2), "m; ahora", ALTURA_ROBOT, "m");

    // Que haga sombra, que no desaparezca en el borde y que lleve SU color
    this.cuerpo.traverse((parte) => {
      parte.castShadow = true;
      parte.frustumCulled = false;
      if (parte instanceof THREE.Mesh && parte.material.name === "Main") {
        parte.material = parte.material.clone(); // copia: solo se pinta ESTE robot
        parte.material.color.set(color);
      }
    });

    const reposo = THREE.AnimationClip.findByName(modelo.animations, "Idle");
    if (!reposo) throw new Error("El robot no trae la animación Idle");
    this.mezclador.clipAction(reposo).play();
  }

  // Avanza la animación el tiempo que ha pasado
  actualizar(dt: number): void {
    this.mezclador.update(dt);
  }
}
