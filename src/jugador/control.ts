// El motor del robot: Rapier resuelve paredes, rampas y escalones; aquí, cómo se SIENTE
import RAPIER from "@dimforge/rapier3d-compat";
import * as THREE from "three";
import type { Entrada } from "../nucleo/entrada";
import {
  ACELERACION, ALTURA_CAIDA, ALTURA_ESCALON, ALTURA_ROBOT, ALTURA_SALTO, GRAVEDAD,
  PENDIENTE_MAXIMA, PUNTO_REAPARICION, RADIO_CAPSULA, RAPIDEZ_GIRO, VELOCIDAD,
} from "../config";

const CENTRO = ALTURA_ROBOT / 2; // la cápsula se mide desde su centro; el robot, desde los pies

export class Control {
  readonly velocidad = new THREE.Vector3(); // la velocidad REAL: lo que se ha movido de verdad
  private impulso = new THREE.Vector3(); // la velocidad que QUIERE llevar (con su inercia)
  enSuelo = true; // ¿está pisando algo?
  private cuerpo: THREE.Object3D;
  private solido: RAPIER.RigidBody; // el cuerpo físico invisible
  private capsula: RAPIER.Collider; // su forma para chocar: una pastilla
  private controlador: RAPIER.KinematicCharacterController;

  constructor(cuerpo: THREE.Object3D, mundo: RAPIER.World) {
    this.cuerpo = cuerpo;
    const { x, y, z } = cuerpo.position;
    this.solido = mundo.createRigidBody(
      RAPIER.RigidBodyDesc.kinematicPositionBased().setTranslation(x, y + CENTRO, z),
    );
    const mitadRecta = CENTRO - RADIO_CAPSULA; // la cápsula: un tubo con media esfera arriba y abajo
    this.capsula = mundo.createCollider(RAPIER.ColliderDesc.capsule(mitadRecta, RADIO_CAPSULA), this.solido);

    this.controlador = mundo.createCharacterController(0.01); // 1 cm de margen con las paredes
    this.controlador.enableAutostep(ALTURA_ESCALON, 0.2, true); // sube escalones bajos sin saltar
    this.controlador.enableSnapToGround(0.3); // al bajar una rampa, no sale volando
    this.controlador.setMaxSlopeClimbAngle(THREE.MathUtils.degToRad(PENDIENTE_MAXIMA));
  }

  // Deja de chocar (al explotar)
  desactivar(): void {
    this.capsula.setEnabled(false);
  }

  // Un empujón hacia arriba desde fuera (un trampolín): lo justo para subir "altura" metros
  lanzar(altura: number): void {
    this.impulso.y = Math.sqrt(2 * GRAVEDAD * altura);
    this.enSuelo = false;
  }

  // "rapidezMaxima": normalmente 6 m/s; con la bomba, más (la prisa)
  paso(entrada: Entrada, dt: number, rapidezMaxima = VELOCIDAD): void {
    // 1. Lo que quiere: en diagonal NO corre más (largo máximo 1)
    const deseada = new THREE.Vector3(entrada.x, 0, entrada.z);
    if (deseada.length() > 1) deseada.normalize();
    deseada.multiplyScalar(rapidezMaxima);

    // 2. Aceleración: la velocidad se acerca a la deseada, sin saltos bruscos
    const cambio = deseada.sub(this.impulso).setY(0);
    const maximo = ACELERACION * dt;
    if (cambio.length() > maximo) cambio.setLength(maximo);
    this.impulso.add(cambio);

    // 3. Salto y gravedad. En el suelo basta un empujoncito hacia abajo (−2 cm):
    //    si se le pide caer mucho, Rapier deja de subir escalones
    if (entrada.saltar && this.enSuelo) {
      this.impulso.y = Math.sqrt(2 * GRAVEDAD * ALTURA_SALTO); // lo justo para subir 1,5 m
    } else if (this.enSuelo) {
      this.impulso.y = -0.02 / dt;
    } else {
      this.impulso.y -= GRAVEDAD * dt;
    }

    // 4. Rapier corrige el movimiento: no atraviesa paredes, sube rampas y escalones
    const queria = this.impulso.clone().multiplyScalar(dt);
    this.controlador.computeColliderMovement(this.capsula, queria);
    const movido = this.controlador.computedMovement();
    this.enSuelo = this.controlador.computedGrounded();

    const antes = this.solido.translation();
    const ahora = { x: antes.x + movido.x, y: antes.y + movido.y, z: antes.z + movido.z };
    this.solido.setNextKinematicTranslation(ahora);
    this.cuerpo.position.set(ahora.x, ahora.y - CENTRO, ahora.z);

    // 5. No te fíes de lo que quería hacer: mira lo que ha hecho
    this.velocidad.set(movido.x / dt, movido.y / dt, movido.z / dt);

    // 6. Si se cae de la fábrica, vuelve a aparecer encima de la torre
    if (this.cuerpo.position.y < ALTURA_CAIDA) {
      const p = PUNTO_REAPARICION;
      this.solido.setTranslation({ x: p.x, y: p.y + CENTRO, z: p.z }, true);
      this.cuerpo.position.copy(p);
      this.impulso.set(0, 0, 0);
    }

    // 7. Girarse hacia donde va, por el camino más corto
    if (Math.hypot(this.velocidad.x, this.velocidad.z) > 0.1) {
      const objetivo = Math.atan2(this.velocidad.x, this.velocidad.z);
      const diferencia = objetivo - this.cuerpo.rotation.y;
      const corta = Math.atan2(Math.sin(diferencia), Math.cos(diferencia));
      this.cuerpo.rotation.y += corta * Math.min(1, RAPIDEZ_GIRO * dt);
    }
  }
}
