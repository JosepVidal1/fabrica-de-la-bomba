// El fichero principal no hace nada por sí mismo: solo conecta las piezas
import { crearEscena } from "./mundo/escena";

const { renderer, escena, camara } = crearEscena();

// Dibujar UNA vez lo que ve la cámara (todavía no hay bucle)
renderer.render(escena, camara);
