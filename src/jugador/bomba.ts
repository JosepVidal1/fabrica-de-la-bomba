// La bomba: se ve encima de quien la lleva, vuela en curva al lanzarla
// y parpadea en rojo cada vez más rápido cuando queda poco
import * as THREE from "three";
import { ALTURA_LANZAMIENTO, DISTANCIA_LANZAMIENTO, DURACION_LANZAMIENTO } from "../config";

export class Bomba {
  readonly malla = new THREE.Group(); // un grupo: bola + mecha + chispa, se mueven juntas
  private material: THREE.MeshStandardMaterial;
  private chispa: THREE.Mesh;
  private desde = new THREE.Vector3(); // de dónde sale el lanzamiento
  private hacia = new THREE.Vector3(); // dónde caería
  private vuelo = -1; // de 0 a 1 mientras vuela; -1 = no vuela
  private fase = 0; // para el parpadeo

  constructor(escena: THREE.Scene) {
    this.material = new THREE.MeshStandardMaterial({ color: 0x222228, roughness: 0.4, emissive: 0xff2020, emissiveIntensity: 0 });
    const bola = new THREE.Mesh(new THREE.SphereGeometry(0.35, 20, 14), this.material);
    bola.castShadow = true;
    const mecha = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.3), new THREE.MeshStandardMaterial({ color: 0xc9a37a }));
    mecha.position.y = 0.45;
    this.chispa = new THREE.Mesh(new THREE.SphereGeometry(0.09), new THREE.MeshBasicMaterial({ color: 0xffd23f }));
    this.chispa.position.y = 0.62;
    this.malla.add(bola, mecha, this.chispa);
    escena.add(this.malla);
  }

  get volando(): boolean {
    return this.vuelo >= 0;
  }

  get posicion(): THREE.Vector3 {
    return this.malla.position;
  }

  // ¡Lanzarla! Sale de "desde" hacia delante, en la dirección "mirando"
  lanzar(desde: THREE.Vector3, mirando: THREE.Vector3): void {
    this.desde.copy(desde).setY(desde.y + 1.2); // sale de la altura de las manos
    this.hacia.copy(this.desde).addScaledVector(mirando, DISTANCIA_LANZAMIENTO).setY(desde.y + 0.5);
    this.vuelo = 0;
  }

  // Deja de volar (alguien la ha atrapado, o ha caído y vuelve)
  parar(): void {
    this.vuelo = -1;
  }

  // Cada paso: dónde está y cómo parpadea
  actualizar(dt: number, portador: THREE.Vector3 | null, mecha: number): void {
    this.malla.visible = portador !== null;
    if (!portador) return;

    if (this.volando) {
      this.vuelo += dt / DURACION_LANZAMIENTO;
      if (this.vuelo >= 1) {
        this.vuelo = -1; // ¡fallo! ha caído sin dar a nadie: vuelve a quien la lanzó
      } else {
        const t = this.vuelo;
        this.malla.position.lerpVectors(this.desde, this.hacia, t); // la recta…
        this.malla.position.y += 4 * ALTURA_LANZAMIENTO * t * (1 - t); // …más la curva (una parábola)
      }
    }
    if (!this.volando) this.malla.position.copy(portador).setY(portador.y + 2.2); // sobre la cabeza

    // Parpadeo: cuanto menos mecha, más rápido (de 1 a 8 veces por segundo)
    const rapidez = THREE.MathUtils.clamp(10 / Math.max(mecha, 0.1), 1, 8);
    this.fase += dt * rapidez * Math.PI * 2;
    const encendida = Math.sin(this.fase) > 0;
    this.material.emissiveIntensity = encendida ? 1.5 : 0;
    this.chispa.scale.setScalar(encendida ? 1.4 : 0.8);
    this.malla.rotation.y += dt * 2;
  }
}
