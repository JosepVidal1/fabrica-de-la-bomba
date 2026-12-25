// El motor del robot: lo mueve sobre un suelo imaginario (las físicas llegan en la sesión 4)
import * as THREE from "three";
import type { Entrada } from "../nucleo/entrada";

const VELOCIDAD = 6; // m/s: la velocidad normal del diseño
const ACELERACION = 40; // m/s²: llega a tope en 0,15 s (un instante, no hielo)
const RAPIDEZ_GIRO = 12; // cuanto mayor, antes se gira hacia donde va
const GRAVEDAD = 20; // m/s²: el doble que la real, para que el salto no flote
const ALTURA_SALTO = 1.5; // metros, como dice el diseño

export class Control {
  readonly velocidad = new THREE.Vector3(); // hacia dónde va y cuánto corre
  private cuerpo: THREE.Object3D;
  enSuelo = true; // ¿está pisando el suelo?

  constructor(cuerpo: THREE.Object3D) {
    this.cuerpo = cuerpo;
  }

  paso(entrada: Entrada, dt: number): void {
    // 1. Lo que quiere: en diagonal NO corre más (largo máximo 1)
    const deseada = new THREE.Vector3(entrada.x, 0, entrada.z);
    if (deseada.length() > 1) deseada.normalize();
    deseada.multiplyScalar(VELOCIDAD);

    // 2. Aceleración: la velocidad se acerca a la deseada, sin saltos bruscos
    //    (solo en horizontal: lo vertical es cosa del salto y la gravedad)
    const cambio = deseada.sub(this.velocidad).setY(0);
    const maximo = ACELERACION * dt;
    if (cambio.length() > maximo) cambio.setLength(maximo);
    this.velocidad.add(cambio);

    // 3. Salto y gravedad: solo se salta desde el suelo
    if (entrada.saltar && this.enSuelo) {
      this.velocidad.y = Math.sqrt(2 * GRAVEDAD * ALTURA_SALTO); // lo justo para subir 1,5 m
      this.enSuelo = false;
    }
    this.velocidad.y -= GRAVEDAD * dt;

    // 4. Moverse lo que toca en este paso
    this.cuerpo.position.addScaledVector(this.velocidad, dt);

    // 5. El suelo imaginario: a la altura 0 no se baja
    if (this.cuerpo.position.y <= 0) {
      this.cuerpo.position.y = 0;
      this.velocidad.y = 0;
      this.enSuelo = true;
    }

    // 6. Girarse hacia donde va, por el camino más corto
    if (Math.hypot(this.velocidad.x, this.velocidad.z) > 0.1) {
      const objetivo = Math.atan2(this.velocidad.x, this.velocidad.z);
      const diferencia = objetivo - this.cuerpo.rotation.y;
      const corta = Math.atan2(Math.sin(diferencia), Math.cos(diferencia));
      this.cuerpo.rotation.y += corta * Math.min(1, RAPIDEZ_GIRO * dt);
    }
  }
}
