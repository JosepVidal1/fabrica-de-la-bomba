// El marcador: lo que pasa en la partida, en HTML encima del juego (no es 3D)
import type { Partida } from "../reglas/partida";

interface Ficha { nombre: string; color: string } // lo que el marcador necesita de cada jugador

// Un trozo de HTML con su estilo, pegado encima del juego
function caja(estilo: string): HTMLDivElement {
  const div = document.createElement("div");
  div.style.cssText = "position:fixed;color:#fff;font-family:system-ui,sans-serif;text-shadow:0 2px 6px #000;" + estilo;
  document.body.appendChild(div);
  return div;
}

export class Marcador {
  private grande = caja("inset:0;display:flex;align-items:center;justify-content:center;font-size:72px;font-weight:900;pointer-events:none");
  private arriba = caja("top:14px;left:0;right:0;text-align:center;font-size:24px;font-weight:700;color:#ff4d4d");
  private lista = caja("top:10px;right:14px;font-size:18px;line-height:1.6;text-align:right");
  private revancha = document.createElement("button");
  private fichas: Ficha[];
  private eliminado = ""; // quién explotó el último (para el aviso)
  private antes = ""; // lo que se escribió la última vez: si no cambia, no se toca el HTML

  constructor(fichas: Ficha[]) {
    this.fichas = fichas;
    // El botón de revancha: recargar la página = partida nueva
    this.revancha.textContent = "🔁 ¡Revancha!";
    this.revancha.style.cssText = "position:fixed;left:50%;top:62%;transform:translateX(-50%);display:none;" +
      "font-size:28px;font-weight:800;padding:14px 32px;border:0;border-radius:14px;background:#ffd23f;cursor:pointer";
    this.revancha.onclick = () => location.reload();
    document.body.appendChild(this.revancha);
  }

  explotado(nombre: string): void {
    this.eliminado = nombre;
  }

  // Cada paso: escribe lo que toca según la fase de la partida
  actualizar(partida: Partida): void {
    let grande = "";
    if (partida.fase === "cuenta") grande = String(Math.ceil(partida.reloj)); // 3, 2, 1…
    if (partida.fase === "pausa") grande = this.eliminado === "Tú" ? "💥 ¡Has explotado!" : `💥 ¡${this.eliminado} ha explotado!`;
    if (partida.fase === "fin") grande = partida.ganador === "Tú" ? "🏆 ¡HAS GANADO!" : `🏆 Gana ${partida.ganador}`;

    const arriba = partida.portador === "Tú" ? "💣 ¡La llevas TÚ! ¡Pásala! (E o clic para lanzar)" : "";

    // La lista: los vivos con 🤖, los eliminados con 👻 y tachados; el que la lleva, con 💣
    const lista = this.fichas.map((f) => {
      const fantasma = !partida.vivos.has(f.nombre);
      const estilo = fantasma ? "opacity:.45;text-decoration:line-through" : "";
      const bomba = f.nombre === partida.portador ? " 💣" : "";
      return `<div style="color:${f.color};${estilo}">${fantasma ? "👻" : "🤖"} ${f.nombre}${bomba}</div>`;
    }).join("");

    const todo = grande + arriba + lista + partida.fase;
    if (todo === this.antes) return; // nada nuevo: no gastamos en redibujar el HTML
    this.antes = todo;
    this.grande.textContent = grande;
    this.arriba.textContent = arriba;
    this.lista.innerHTML = lista;
    this.revancha.style.display = partida.fase === "fin" ? "block" : "none";
  }
}
