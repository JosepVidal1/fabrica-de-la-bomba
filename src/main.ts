// El fichero principal no hace nada por sí mismo: solo conecta las piezas
import { crearEscena } from "./mundo/escena";
import { crearCielo } from "./mundo/cielo";
import { crearEscenario } from "./mundo/escenario";
import { crearCajas } from "./mundo/cajas";
import { iniciarBucle } from "./nucleo/bucle";
import { crearPanel } from "./ui/panel";
import { cargarModelo, Personaje } from "./jugador/personaje";
import { leerEntrada } from "./nucleo/entrada";
import { Control } from "./jugador/control";
import { CamaraSeguimiento } from "./mundo/camara";
import { ALTURA_TRAMPOLIN, COLOR_JUGADOR } from "./config";
import { crearMundoFisico } from "./fisica/mundo";
import { crearTrampolines } from "./mundo/trampolin";

const PASO = 1 / 60; // la lógica avanza 60 veces por segundo
const VELOCIDAD_GIRO = 1.2; // radianes por segundo: una vuelta cada 5 s, más o menos

const { renderer, escena, camara, cubo } = crearEscena();
crearCielo(escena);
crearEscenario(escena); // la torre y las rampas
crearCajas(escena); // las cajas de petardos
const trampolines = crearTrampolines(escena); // los 2 amarillos: no chocan, te lanzan
cubo.position.y = 4.5; // el cubo sube encima de la torre, como un faro
const contarImagen = crearPanel(renderer);
const mundo = await crearMundoFisico(escena); // lo que choca: suelo, torre, rampas y cajas

// El robot: esperamos a que el modelo termine de cargar
const robot = new Personaje(await cargarModelo(), COLOR_JUGADOR);
robot.cuerpo.position.set(0, 0, 6); // delante de la torre
escena.add(robot.cuerpo);
const control = new Control(robot.cuerpo, mundo); // el motor que lo mueve
const seguimiento = new CamaraSeguimiento(camara, robot.cuerpo); // la cámara A

iniciarBucle(
  PASO,
  // La lógica: mover las cosas UN paso
  (dt) => {
    cubo.rotation.y += VELOCIDAD_GIRO * dt;
    cubo.rotation.x += VELOCIDAD_GIRO * 0.5 * dt;
    control.paso(leerEntrada(), dt); // el jugador decide, el motor mueve
    mundo.step(); // la física avanza un paso
    for (const trampolin of trampolines) {
      if (control.enSuelo && trampolin.pisado(robot.cuerpo.position)) {
        control.lanzar(ALTURA_TRAMPOLIN); // ¡boing!
        trampolin.botar();
      }
      trampolin.actualizar(dt);
    }
    const rapidez = Math.hypot(control.velocidad.x, control.velocidad.z);
    robot.animar(rapidez, control.enSuelo); // la animación sale del estado
    robot.actualizar(dt);
    seguimiento.seguir(robot.cuerpo, control.velocidad, dt); // la cámara va detrás, con retardo
  },
  // El dibujo: pintar lo que hay ahora mismo
  () => {
    renderer.render(escena, camara);
    contarImagen(); // una imagen más para el panel
  },
);
