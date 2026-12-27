// El cerebro de un rival del ordenador: decide su Entrada, como si tuviera un mando
import * as THREE from "three";
import type { Entrada } from "../nucleo/entrada";
import type { Partida } from "../reglas/partida";
import type { Jugador } from "./jugador";
import { DISTANCIA_LANZAMIENTO, DISTANCIA_PELIGRO, RADIO_SEGURO } from "../config";

export function pensarBot(yo: Jugador, todos: Jugador[], partida: Partida): Entrada {
  const direccion = new THREE.Vector3();
  let lanzar = false;
  const portador = todos.find((j) => j.nombre === partida.portador);

  if (portador === yo) {
    // Llevo la bomba: persigo al más cercano al que se la pueda pasar
    const presas = todos.filter((j) => j !== yo && j.vivo && !(j.nombre === partida.anterior && partida.sinDevolver > 0));
    const presa = masCercano(yo, presas);
    if (presa) {
      direccion.subVectors(presa.posicion, yo.posicion);
      // Si está a tiro y la tengo delante, a veces la lanzo (2 % de las veces, cada paso)
      const lejos = direccion.length();
      const delante = direccion.clone().setY(0).normalize().dot(yo.mirando) > 0.95;
      lanzar = lejos > 3 && lejos < DISTANCIA_LANZAMIENTO && delante && Math.random() < 0.02;
    }
  } else if (portador) {
    // La lleva otro: si está cerca, huyo… y un poco de lado, para rodear obstáculos
    const huida = new THREE.Vector3().subVectors(yo.posicion, portador.posicion).setY(0);
    if (huida.length() < DISTANCIA_PELIGRO) {
      huida.normalize();
      const lado = new THREE.Vector3(-huida.z, 0, huida.x); // 90° a la izquierda
      direccion.copy(huida).addScaledVector(lado, 0.6);
    }
  }
  direccion.setY(0);
  if (direccion.length() > 0) direccion.normalize();

  // Cerca del borde: tirar hacia el centro, más cuanto más cerca del vacío
  const lejos = Math.hypot(yo.posicion.x, yo.posicion.z);
  if (lejos > RADIO_SEGURO) {
    direccion.addScaledVector(new THREE.Vector3(-yo.posicion.x, 0, -yo.posicion.z).normalize(), (lejos - RADIO_SEGURO) * 2);
  }
  if (direccion.length() > 1) direccion.normalize();

  // Atascado contra algo (quiere moverse pero casi no avanza): ¡salta!
  const v = yo.control.velocidad;
  const atascado = direccion.length() > 0.5 && Math.hypot(v.x, v.z) < 1;
  return { x: direccion.x, z: direccion.z, saltar: atascado, accion: lanzar };
}

function masCercano(yo: Jugador, otros: Jugador[]): Jugador | undefined {
  let mejor: Jugador | undefined;
  for (const otro of otros) {
    if (!mejor || yo.posicion.distanceTo(otro.posicion) < yo.posicion.distanceTo(mejor.posicion)) mejor = otro;
  }
  return mejor;
}
