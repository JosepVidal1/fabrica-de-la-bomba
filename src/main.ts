// El fichero principal no hace nada por sí mismo: solo conecta las piezas
import { crearEscena } from "./mundo/escena";
import { iniciarBucle } from "./nucleo/bucle";

const PASO = 1 / 60; // la lógica avanza 60 veces por segundo
const VELOCIDAD_GIRO = 1.2; // radianes por segundo: una vuelta cada 5 s, más o menos

const { renderer, escena, camara, cubo } = crearEscena();

iniciarBucle(
  PASO,
  // La lógica: mover las cosas UN paso
  (dt) => {
    cubo.rotation.y += VELOCIDAD_GIRO * dt;
    cubo.rotation.x += VELOCIDAD_GIRO * 0.5 * dt;
  },
  // El dibujo: pintar lo que hay ahora mismo
  () => renderer.render(escena, camara),
);
