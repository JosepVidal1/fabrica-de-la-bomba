// Los trampolines amarillos: si los pisas, te lanzan por los aires
import * as THREE from "three";
import { RADIO_TRAMPOLIN } from "../config";

// A 90° y 270°: lejos de las rampas (0° y 180°), de las cajas y de donde aparece el robot
const POSICIONES = [new THREE.Vector3(0, 0, 10), new THREE.Vector3(0, 0, -10)];

export class Trampolin {
  readonly malla: THREE.Mesh;
  private rebote = 0; // de 1 a 0: lo que dura el "boing" de la animación

  constructor(posicion: THREE.Vector3) {
    this.malla = new THREE.Mesh(
      new THREE.CylinderGeometry(RADIO_TRAMPOLIN, RADIO_TRAMPOLIN * 1.1, 0.2, 24),
      // Amarillo = ayuda (la regla de colores del diseño). Brilla un poco para llamar la atención
      new THREE.MeshStandardMaterial({ color: 0xffd23f, emissive: 0xffd23f, emissiveIntensity: 0.35 }),
    );
    this.malla.position.copy(posicion).setY(0.1); // la mitad de su grosor
    this.malla.receiveShadow = true;
  }

  // ¿Los pies están encima? (solo mira el plano: la altura la comprueba quien llama)
  pisado(pies: THREE.Vector3): boolean {
    const dx = pies.x - this.malla.position.x;
    const dz = pies.z - this.malla.position.z;
    return Math.hypot(dx, dz) < RADIO_TRAMPOLIN && pies.y < 0.5;
  }

  botar(): void {
    this.rebote = 1; // empieza el "boing"
  }

  // La animación: se aplasta y vuelve a su forma, como un muelle
  actualizar(dt: number): void {
    this.rebote = Math.max(0, this.rebote - dt * 3); // dura 1/3 de segundo
    this.malla.scale.y = 1 - Math.sin(this.rebote * Math.PI) * 0.6;
  }
}

export function crearTrampolines(escena: THREE.Scene): Trampolin[] {
  return POSICIONES.map((posicion) => {
    const trampolin = new Trampolin(posicion);
    escena.add(trampolin.malla);
    return trampolin;
  });
}
