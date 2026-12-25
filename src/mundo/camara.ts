// La cámara A: desde arriba, inclinada, sigue al robot con un poco de retardo
import * as THREE from "three";
import {
  CAMARA_ADELANTO,
  CAMARA_DESPLAZAMIENTO,
  CAMARA_SUAVIDAD,
  CAMARA_SUAVIDAD_ADELANTO,
} from "../config";

export class CamaraSeguimiento {
  private camara: THREE.PerspectiveCamera;
  private mirada = new THREE.Vector3(); // el punto al que mira, también con retardo
  private adelanto = new THREE.Vector3(); // cuánto mira por delante del robot

  constructor(camara: THREE.PerspectiveCamera, objetivo: THREE.Object3D) {
    this.camara = camara;
    this.mirada.copy(objetivo.position);
    camara.position.copy(objetivo.position).add(CAMARA_DESPLAZAMIENTO); // empieza ya en su sitio
    camara.lookAt(this.mirada);
  }

  seguir(objetivo: THREE.Object3D, velocidad: THREE.Vector3, dt: number): void {
    // 1. El adelanto se acerca poco a poco al que toca (velocidad × 0,3 s, en el suelo)
    const adelantoDeseado = velocidad.clone().multiplyScalar(CAMARA_ADELANTO).setY(0);
    this.adelanto.lerp(adelantoDeseado, 1 - Math.exp(-CAMARA_SUAVIDAD_ADELANTO * dt));

    // 2. El punto de interés: el robot más el adelanto, en el suelo
    const delante = objetivo.position.clone().add(this.adelanto).setY(0);

    // 3. La cámara y su mirada recorren una parte del camino en cada paso
    const t = 1 - Math.exp(-CAMARA_SUAVIDAD * dt);
    this.camara.position.lerp(delante.clone().add(CAMARA_DESPLAZAMIENTO), t);
    this.mirada.lerp(delante, t);
    this.camara.lookAt(this.mirada);
  }
}
