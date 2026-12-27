// La entrada: venga de donde venga, el juego recibe LO MISMO
export interface Entrada {
  x: number; // -1 izquierda … 1 derecha
  z: number; // -1 hacia arriba de la pantalla … 1 hacia abajo
  saltar: boolean; // solo es true en el paso en que se pulsa
  accion: boolean; // lanzar la bomba (o empujar, si eres fantasma)
}

// ── Teclado y ratón ──────────────────────────────────────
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

// ── Mando ────────────────────────────────────────────────
const ZONA_MUERTA = 0.2; // el stick nunca está en 0 exacto: por debajo de esto, quieto
let antes = { saltar: false, accion: false }; // botones del mando en el paso anterior

function leerMando(): Entrada {
  const mando = navigator.getGamepads().find((m): m is Gamepad => m !== null);
  if (!mando) return { x: 0, z: 0, saltar: false, accion: false };

  const eje = (valor = 0) => (Math.abs(valor) < ZONA_MUERTA ? 0 : valor);
  const saltar = mando.buttons[0]?.pressed ?? false; // botón A (abajo)
  const accion = mando.buttons[2]?.pressed ?? false; // botón X (izquierda)
  const lectura = {
    x: eje(mando.axes[0]), // stick izquierdo, de lado a lado
    z: eje(mando.axes[1]), // stick izquierdo, arriba y abajo
    saltar: saltar && !antes.saltar, // pulsación: ahora sí y antes no
    accion: accion && !antes.accion,
  };
  antes = { saltar, accion };
  return lectura;
}

// ── Todo junto ───────────────────────────────────────────
export function leerEntrada(): Entrada {
  const mando = leerMando();
  const teclado = {
    x: tecla("KeyD", "ArrowRight") - tecla("KeyA", "ArrowLeft"),
    z: tecla("KeyS", "ArrowDown") - tecla("KeyW", "ArrowUp"),
  };
  const entrada = {
    x: teclado.x || mando.x, // si el teclado dice 0, manda el mando
    z: teclado.z || mando.z,
    saltar: recien.has("Space") || mando.saltar,
    accion: recien.has("KeyE") || recien.has("Clic") || mando.accion,
  };
  recien.clear(); // las pulsaciones solo valen UNA vez
  return entrada;
}
