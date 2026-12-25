// El motor del robot: lo mueve sobre un suelo imaginario (las físicas llegan en la sesión 4)
import * as THREE from "three";
import type { Entrada } from "../nucleo/entrada";

const VELOCIDAD = 6; // m/s: la velocidad normal del diseño
const ACELERACION = 40; // m/s²: llega a tope en 0,15 s (un instante, no hielo)
const RAPIDEZ_GIRO = 12; // cuanto mayor, antes se gira hacia donde va

export class Control {
  readonly velocidad = new THREE.Vector3(); // hacia dónde va y cuánto corre
  private cuerpo: THREE.Object3D;

  constructor(cuerpo: THREE.Object3D) {
    this.cuerpo = cuerpo;
  }

  paso(entrada: Entrada, dt: number): void {
    // 1. Lo que quiere: en diagonal NO corre más (largo máximo 1)
    const deseada = new THREE.Vector3(entrada.x, 0, entrada.z);
    if (deseada.length() > 1) deseada.normalize();
    deseada.multiplyScalar(VELOCIDAD);

    // 2. Aceleración: la velocidad se acerca a la deseada, sin saltos bruscos
    const cambio = deseada.sub(this.velocidad);
    const maximo = ACELERACION * dt;
    if (cambio.length() > maximo) cambio.setLength(maximo);
    this.velocidad.add(cambio);

    // 3. Moverse lo que toca en este paso
    this.cuerpo.position.addScaledVector(this.velocidad, dt);

    // 4. Girarse hacia donde va, por el camino más corto
    if (this.velocidad.length() > 0.1) {
      const objetivo = Math.atan2(this.velocidad.x, this.velocidad.z);
      const diferencia = objetivo - this.cuerpo.rotation.y;
      const corta = Math.atan2(Math.sin(diferencia), Math.cos(diferencia));
      this.cuerpo.rotation.y += corta * Math.min(1, RAPIDEZ_GIRO * dt);
    }
  }
}
