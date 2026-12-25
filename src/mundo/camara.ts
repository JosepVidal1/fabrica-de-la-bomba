// La cámara A: desde arriba, inclinada, sigue al robot con un poco de retardo
import * as THREE from "three";

const DESPLAZAMIENTO = new THREE.Vector3(0, 11, 9); // dónde va respecto al robot: arriba y detrás
const SUAVIDAD = 5; // cuanto mayor, menos retardo (antes alcanza al robot)

export class CamaraSeguimiento {
  private camara: THREE.PerspectiveCamera;
  private mirada = new THREE.Vector3(); // el punto al que mira, también con retardo

  constructor(camara: THREE.PerspectiveCamera, objetivo: THREE.Object3D) {
    this.camara = camara;
    this.mirada.copy(objetivo.position);
    camara.position.copy(objetivo.position).add(DESPLAZAMIENTO); // empieza ya en su sitio
    camara.lookAt(this.mirada);
  }

  seguir(objetivo: THREE.Object3D, dt: number): void {
    const t = 1 - Math.exp(-SUAVIDAD * dt); // qué parte del camino recorre en este paso
    const deseada = objetivo.position.clone().add(DESPLAZAMIENTO);
    this.camara.position.lerp(deseada, t);
    this.mirada.lerp(objetivo.position, t);
    this.camara.lookAt(this.mirada);
  }
}
