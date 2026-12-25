// La entrada: venga de donde venga, el juego recibe LO MISMO
export interface Entrada {
  x: number; // -1 izquierda … 1 derecha
  z: number; // -1 hacia arriba de la pantalla … 1 hacia abajo
  saltar: boolean; // solo es true en el paso en que se pulsa
  accion: boolean; // lanzar la bomba (o empujar, si eres fantasma)
}

const mantenidas = new Set<string>(); // teclas que siguen apretadas
const recien = new Set<string>(); // pulsadas desde el último paso

addEventListener("keydown", (e) => {
  if (!e.repeat) recien.add(e.code); // la repetición automática no cuenta
  mantenidas.add(e.code);
});
addEventListener("keyup", (e) => mantenidas.delete(e.code));
addEventListener("blur", () => mantenidas.clear()); // al cambiar de ventana, se sueltan
addEventListener("mousedown", (e) => {
  if (e.button === 0) recien.add("Clic"); // 0 = botón izquierdo
});

// ¿Está apretada alguna de estas teclas? (true = 1, false = 0)
const tecla = (...codigos: string[]) => Number(codigos.some((c) => mantenidas.has(c)));

export function leerEntrada(): Entrada {
  const entrada = {
    x: tecla("KeyD", "ArrowRight") - tecla("KeyA", "ArrowLeft"),
    z: tecla("KeyS", "ArrowDown") - tecla("KeyW", "ArrowUp"),
    saltar: recien.has("Space"),
    accion: recien.has("KeyE") || recien.has("Clic"),
  };
  recien.clear(); // las pulsaciones solo valen UNA vez
  return entrada;
}
