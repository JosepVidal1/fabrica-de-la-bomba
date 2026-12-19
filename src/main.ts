// El fichero principal no hace nada por sí mismo: solo conecta las piezas
import { crearEscena } from "./mundo/escena";
import { crearCielo } from "./mundo/cielo";
import { crearEscenario } from "./mundo/escenario";
import { crearCajas } from "./mundo/cajas";
import { iniciarBucle } from "./nucleo/bucle";
import { crearPanel } from "./ui/panel";

const PASO = 1 / 60; // la lógica avanza 60 veces por segundo
const VELOCIDAD_GIRO = 1.2; // radianes por segundo: una vuelta cada 5 s, más o menos

const { renderer, escena, camara, cubo } = crearEscena();
crearCielo(escena); // el atardecer de fondo
crearEscenario(escena); // la torre y las rampas
crearCajas(escena); // las cajas de petardos
cubo.position.y = 4.5; // el cubo sube encima de la torre, como un faro
const contarImagen = crearPanel(renderer); // el "pulsador" del panel

iniciarBucle(
  PASO,
  (dt) => {
    cubo.rotation.y += VELOCIDAD_GIRO * dt;
    cubo.rotation.x += VELOCIDAD_GIRO * 0.5 * dt;
  },
  () => {
    renderer.render(escena, camara);
    contarImagen(); // una imagen más para el panel
  },
);
