// El robot: su propio esqueleto, su color y sus animaciones
import * as THREE from "three";
import { GLTFLoader, type GLTF } from "three/addons/loaders/GLTFLoader.js";
import * as SkeletonUtils from "three/addons/utils/SkeletonUtils.js";
import { ALTURA_ROBOT, FUNDIDO, RAPIDEZ_ANDAR, RAPIDEZ_CORRER } from "../config";

// Carga el modelo UNA vez; cada robot hará su propia copia
export function cargarModelo(): Promise<GLTF> {
  return new GLTFLoader().loadAsync("modelos/robot.glb");
}

export class Personaje {
  readonly cuerpo: THREE.Object3D;
  private mezclador: THREE.AnimationMixer;
  private acciones = new Map<string, THREE.AnimationAction>(); // nombre → animación
  private actual: THREE.AnimationAction; // la que suena ahora
  private muerto = false; // si ha explotado, ya no cambia de animación
  private ocupado = 0; // s que quedan de una animación especial (lanzar): mientras, no se cambia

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

    // Preparar las 14 animaciones; el salto suena una vez y se queda al final
    for (const clip of modelo.animations) {
      this.acciones.set(clip.name, this.mezclador.clipAction(clip));
    }
    const salto = this.accion("Jump");
    salto.setLoop(THREE.LoopOnce, 1);
    salto.clampWhenFinished = true;

    this.actual = this.accion("Idle");
    this.actual.play();
  }

  // Busca una animación por su nombre (y avisa si no existe)
  private accion(nombre: string): THREE.AnimationAction {
    const accion = this.acciones.get(nombre);
    if (!accion) throw new Error(`El robot no trae la animación ${nombre}`);
    return accion;
  }

  // La animación la decide el ESTADO (rapidez y suelo), no las teclas
  animar(rapidez: number, enSuelo: boolean): void {
    if (this.muerto || this.ocupado > 0) return;
    let nombre = "Idle";
    if (!enSuelo) nombre = "Jump";
    else if (rapidez > RAPIDEZ_CORRER) nombre = "Running";
    else if (rapidez > RAPIDEZ_ANDAR) nombre = "Walking";

    const siguiente = this.accion(nombre);
    if (siguiente === this.actual) return; // ya está sonando

    // Fundido: una se apaga mientras la otra se enciende
    this.actual.fadeOut(FUNDIDO);
    siguiente.reset().setEffectiveWeight(1).fadeIn(FUNDIDO).play();
    this.actual = siguiente;
  }

  // Una animación especial que se ve entera aunque se mueva (por ejemplo, "Punch" al lanzar)
  gesto(nombre: string, segundos: number): void {
    if (this.muerto) return;
    const gesto = this.accion(nombre);
    this.actual.fadeOut(0.1);
    gesto.reset().setEffectiveWeight(1).fadeIn(0.1).play();
    this.actual = gesto;
    this.ocupado = segundos;
  }

  // ¡BUM! Cae al suelo una vez y se queda así
  morir(): void {
    this.muerto = true;
    const muerte = this.accion("Death");
    muerte.setLoop(THREE.LoopOnce, 1);
    muerte.clampWhenFinished = true;
    this.actual.fadeOut(0.1);
    muerte.reset().fadeIn(0.1).play();
    this.actual = muerte;
  }

  // Avanza la animación el tiempo que ha pasado
  actualizar(dt: number): void {
    this.ocupado = Math.max(0, this.ocupado - dt);
    this.mezclador.update(dt);
  }
}
