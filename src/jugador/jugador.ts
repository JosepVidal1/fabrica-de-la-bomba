// Un jugador: un nombre + lo que se ve (Personaje) + lo que se mueve (Control)
import type RAPIER from "@dimforge/rapier3d-compat";
import * as THREE from "three";
import type { GLTF } from "three/addons/loaders/GLTFLoader.js";
import type { Entrada } from "../nucleo/entrada";
import { Control } from "./control";
import { Personaje } from "./personaje";

export class Jugador {
  readonly nombre: string;
  readonly color: string;
  readonly personaje: Personaje;
  readonly control: Control;
  vivo = true;

  constructor(nombre: string, color: string, donde: THREE.Vector3, modelo: GLTF, escena: THREE.Scene, mundo: RAPIER.World) {
    this.nombre = nombre;
    this.color = color;
    this.personaje = new Personaje(modelo, color);
    this.personaje.cuerpo.position.copy(donde);
    escena.add(this.personaje.cuerpo);
    this.control = new Control(this.personaje.cuerpo, mundo);
  }

  get posicion(): THREE.Vector3 {
    return this.personaje.cuerpo.position;
  }

  // Hacia dónde mira (el robot gira hacia donde corre)
  get mirando(): THREE.Vector3 {
    const giro = this.personaje.cuerpo.rotation.y;
    return new THREE.Vector3(Math.sin(giro), 0, Math.cos(giro));
  }

  // Un paso de lógica: moverse (si sigue vivo) y animarse
  paso(entrada: Entrada, dt: number, rapidezMaxima: number): void {
    if (this.vivo) {
      this.control.paso(entrada, dt, rapidezMaxima);
      const v = this.control.velocidad;
      this.personaje.animar(Math.hypot(v.x, v.z), this.control.enSuelo);
    }
    this.personaje.actualizar(dt);
  }

  // ¡BUM!
  explotar(): void {
    this.vivo = false;
    this.control.desactivar();
    this.personaje.morir();
  }
}
