// El fichero principal no hace nada por sí mismo: solo conecta las piezas
import * as THREE from "three";
import { crearEscena } from "./mundo/escena";
import { crearCielo } from "./mundo/cielo";
import { crearEscenario } from "./mundo/escenario";
import { crearCajas } from "./mundo/cajas";
import { iniciarBucle } from "./nucleo/bucle";
import { crearPanel } from "./ui/panel";
import { cargarModelo } from "./jugador/personaje";
import { leerEntrada } from "./nucleo/entrada";
import { CamaraSeguimiento } from "./mundo/camara";
import { ALTURA_TRAMPOLIN, COLOR_JUGADOR, DISTANCIA_PASE } from "./config";
import { crearMundoFisico } from "./fisica/mundo";
import { crearTrampolines } from "./mundo/trampolin";
import { Jugador } from "./jugador/jugador";
import { pensarBot } from "./jugador/bot";
import { Partida } from "./reglas/partida";

const PASO = 1 / 60; // la lógica avanza 60 veces por segundo

const { renderer, escena, camara, cubo } = crearEscena();
crearCielo(escena);
crearEscenario(escena); // la torre y las rampas
crearCajas(escena); // las cajas de petardos
const trampolines = crearTrampolines(escena); // los 2 amarillos: no chocan, te lanzan
cubo.scale.setScalar(0.35); // el cubo naranja hace de bomba provisional (paso 6: la de verdad)
const contarImagen = crearPanel(renderer);
const mundo = await crearMundoFisico(escena); // lo que choca: suelo, torre, rampas y cajas

// Los 4 jugadores: tú y 3 rivales del ordenador, cada uno con su color
const modelo = await cargarModelo();
const tu = new Jugador("Tú", COLOR_JUGADOR, new THREE.Vector3(0, 0, 6), modelo, escena, mundo);
const jugadores = [
  tu,
  new Jugador("Chispas", "#9b5de5", new THREE.Vector3(0, 0, -6), modelo, escena, mundo),
  new Jugador("Mecha", "#f15bb5", new THREE.Vector3(5.5, 0, -3), modelo, escena, mundo),
  new Jugador("Pólvora", "#8ac926", new THREE.Vector3(-5.5, 0, -3), modelo, escena, mundo),
];
const partida = new Partida(jugadores.map((j) => j.nombre));
const seguimiento = new CamaraSeguimiento(camara, tu.personaje.cuerpo); // la cámara A

iniciarBucle(
  PASO,
  // La lógica: mover las cosas UN paso
  (dt) => {
    // 1. Cada uno decide y se mueve; el de la bomba, con prisa
    for (const j of jugadores) {
      const entrada = j === tu ? leerEntrada() : pensarBot(j, jugadores, partida);
      j.paso(entrada, dt, partida.velocidad(j.nombre));
    }
    mundo.step(); // la física avanza un paso

    // 2. Trampolines: a cualquiera que los pise
    for (const trampolin of trampolines) {
      for (const j of jugadores) {
        if (j.vivo && j.control.enSuelo && trampolin.pisado(j.posicion)) {
          j.control.lanzar(ALTURA_TRAMPOLIN); // ¡boing!
          trampolin.botar();
        }
      }
      trampolin.actualizar(dt);
    }

    // 3. Pases tocando: el de la bomba, contra cualquiera que esté a menos de 1,2 m
    const portador = jugadores.find((j) => j.nombre === partida.portador);
    for (const otro of jugadores) {
      if (portador && otro !== portador && portador.posicion.distanceTo(otro.posicion) < DISTANCIA_PASE) {
        partida.pasar(portador.nombre, otro.nombre); // las reglas deciden si vale
      }
    }

    // 4. Las reglas avanzan; si alguien explota, cae al suelo
    const eliminado = partida.avanzar(dt);
    if (eliminado) {
      jugadores.find((j) => j.nombre === eliminado)?.explotar();
      console.log("💥", eliminado, "ha explotado");
      if (partida.ganador) console.log("🏆 Gana", partida.ganador);
    }

    // 5. La bomba provisional flota y gira sobre la cabeza de quien la lleva
    const lleva = jugadores.find((j) => j.nombre === partida.portador);
    cubo.visible = lleva !== undefined;
    if (lleva) cubo.position.copy(lleva.posicion).setY(lleva.posicion.y + 2.2);
    cubo.rotation.y += 3 * dt;

    seguimiento.seguir(tu.personaje.cuerpo, tu.control.velocidad, dt); // la cámara va detrás, con retardo
  },
  // El dibujo: pintar lo que hay ahora mismo
  () => {
    renderer.render(escena, camara);
    contarImagen(); // una imagen más para el panel
  },
);
