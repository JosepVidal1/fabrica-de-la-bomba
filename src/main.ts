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
import { ALTURA_TRAMPOLIN, COLOR_JUGADOR, DISTANCIA_PASE, RADIO_ATRAPAR } from "./config";
import { crearMundoFisico } from "./fisica/mundo";
import { crearTrampolines } from "./mundo/trampolin";
import { Jugador } from "./jugador/jugador";
import { pensarBot } from "./jugador/bot";
import { Partida } from "./reglas/partida";
import { Bomba } from "./jugador/bomba";
import { Marcador } from "./ui/marcador";

const PASO = 1 / 60; // la lógica avanza 60 veces por segundo

const { renderer, escena, camara } = crearEscena();
crearCielo(escena);
crearEscenario(escena); // la torre y las rampas
crearCajas(escena); // las cajas de petardos
const trampolines = crearTrampolines(escena); // los 2 amarillos: no chocan, te lanzan
const bomba = new Bomba(escena); // 💣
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
const marcador = new Marcador(jugadores); // cada Jugador ya tiene nombre y color
const seguimiento = new CamaraSeguimiento(camara, tu.personaje.cuerpo); // la cámara A

iniciarBucle(
  PASO,
  // La lógica: mover las cosas UN paso
  (dt) => {
    // 1. Cada uno decide y se mueve; el de la bomba, con prisa… y si pulsa acción, ¡la lanza!
    for (const j of jugadores) {
      const entrada = j === tu ? leerEntrada() : pensarBot(j, jugadores, partida);
      j.paso(entrada, dt, partida.velocidad(j.nombre));
      if (entrada.accion && j.vivo && j.nombre === partida.portador && !bomba.volando) {
        bomba.lanzar(j.posicion, j.mirando);
        j.personaje.gesto("Punch", 0.4); // el gesto de lanzar
      }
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

    // 3. Pases: tocando (si la bomba no vuela) o si la bomba en el aire le da a alguien
    const portador = jugadores.find((j) => j.nombre === partida.portador);
    for (const otro of jugadores) {
      if (!portador || otro === portador) continue;
      if (!bomba.volando && portador.posicion.distanceTo(otro.posicion) < DISTANCIA_PASE) {
        partida.pasar(portador.nombre, otro.nombre); // las reglas deciden si vale
      }
      // ¿La bomba atraviesa su "columna"? Cerca de lado, y entre sus pies y un poco más arriba de la cabeza
      const b = bomba.posicion, o = otro.posicion;
      const deLado = Math.hypot(b.x - o.x, b.z - o.z);
      const aSuAltura = b.y > o.y && b.y < o.y + 2.3;
      if (bomba.volando && deLado < RADIO_ATRAPAR && aSuAltura) {
        if (partida.pasar(portador.nombre, otro.nombre)) bomba.parar(); // ¡le ha dado!
      }
    }

    // 4. Las reglas avanzan; si alguien explota, cae al suelo y el marcador lo cuenta
    const eliminado = partida.avanzar(dt);
    if (eliminado) {
      jugadores.find((j) => j.nombre === eliminado)?.explotar();
      marcador.explotado(eliminado);
    }
    marcador.actualizar(partida);

    // 5. La bomba: sobre la cabeza de quien la lleva, o volando. Si cae sin dar a nadie, vuelve
    const lleva = jugadores.find((j) => j.nombre === partida.portador);
    if (!lleva) bomba.parar(); // explotó en el aire: se acaba el vuelo
    bomba.actualizar(dt, lleva?.posicion ?? null, partida.mecha);

    seguimiento.seguir(tu.personaje.cuerpo, tu.control.velocidad, dt); // la cámara va detrás, con retardo
  },
  // El dibujo: pintar lo que hay ahora mismo
  () => {
    renderer.render(escena, camara);
    contarImagen(); // una imagen más para el panel
  },
);
