// La cámara A: desde arriba, inclinada, sigue al robot con un poco de retardo
import * as THREE from "three";

const DESPLAZAMIENTO = new THREE.Vector3(0, 14, 10); // dónde va respecto al robot: arriba y detrás
const SUAVIDAD = 4; // cuanto mayor, menos retardo (antes alcanza al robot)
const ADELANTO = 0.4; // segundos: mira hacia donde VAS a estar, no donde estás

export class CamaraSeguimiento {
  private camara: THREE.PerspectiveCamera;
  private mirada = new THREE.Vector3(); // el punto al que mira, también con retardo

  constructor(camara: THREE.PerspectiveCamera, objetivo: THREE.Object3D) {
    this.camara = camara;
    this.mirada.copy(objetivo.position);
    camara.position.copy(objetivo.position).add(DESPLAZAMIENTO); // empieza ya en su sitio
    camara.lookAt(this.mirada);
  }

  seguir(objetivo: THREE.Object3D, velocidad: THREE.Vector3, dt: number): void {
    // El punto de interés: un poco por delante del robot, en el suelo
    const delante = objetivo.position.clone().addScaledVector(velocidad, ADELANTO).setY(0);

    const t = 1 - Math.exp(-SUAVIDAD * dt); // qué parte del camino recorre en este paso
    this.camara.position.lerp(delante.clone().add(DESPLAZAMIENTO), t);
    this.mirada.lerp(delante, t);
    this.camara.lookAt(this.mirada);
  }
}
