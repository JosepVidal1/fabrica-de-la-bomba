// Las reglas de la bomba: solo números y nombres.
// No sabe nada de 3D, ni de teclas, ni de la red: por eso se puede probar sola.
import {
  CUENTA_ATRAS, MECHA_MAXIMA, MECHA_MAXIMA_MUCHOS, MECHA_MINIMA, MECHA_MINIMA_MUCHOS,
  MUCHOS_JUGADORES, PAUSA_EXPLOSION, PRISA, SIN_DEVOLVER, VELOCIDAD, VELOCIDAD_MAXIMA,
} from "../config";

// Las 4 fases de una partida, en orden: cuenta → jugando → pausa → jugando → … → fin
export type Fase = "cuenta" | "jugando" | "pausa" | "fin";

export class Partida {
  fase: Fase = "cuenta";
  reloj = CUENTA_ATRAS; // s que quedan de la cuenta atrás o de la pausa
  mecha = 0; // s que quedan para que explote
  portador: string | null = null; // quién lleva la bomba
  anterior: string | null = null; // quién se la pasó
  sinDevolver = 0; // s que quedan sin poder devolvérsela
  conLaBomba = 0; // s que lleva el portador con ella (para la prisa)
  ganador: string | null = null;
  readonly vivos: Set<string>; // los que siguen en juego (sin repetidos)
  private azar: () => number; // de dónde salen los números al azar

  // "azar" se puede cambiar en las pruebas por uno que siempre dé lo mismo
  constructor(jugadores: string[], azar: () => number = Math.random) {
    if (jugadores.length < 2) throw new Error("Hacen falta al menos 2 jugadores");
    this.vivos = new Set(jugadores);
    this.azar = azar;
  }

  // Avanza el tiempo "dt" segundos. Devuelve quién ha explotado (o null si nadie)
  avanzar(dt: number): string | null {
    if (this.fase === "fin") return null;
    if (this.fase !== "jugando") { // cuenta atrás o pausa: solo corre el reloj
      this.reloj -= dt;
      if (this.reloj <= 0) this.repartir();
      return null;
    }
    this.mecha -= dt;
    this.conLaBomba += dt;
    this.sinDevolver = Math.max(0, this.sinDevolver - dt);
    if (this.mecha > 0) return null;

    // ¡BUM! Solo elimina al que la lleva
    const eliminado = this.portador!; // "!": en esta fase seguro que hay portador
    this.vivos.delete(eliminado);
    this.portador = null;
    if (this.vivos.size === 1) {
      this.ganador = [...this.vivos][0]; // el último que queda
      this.fase = "fin";
    } else {
      this.fase = "pausa";
      this.reloj = PAUSA_EXPLOSION;
    }
    return eliminado;
  }

  // Intenta pasar la bomba. Devuelve si se ha podido
  pasar(de: string, a: string): boolean {
    if (this.fase !== "jugando" || de !== this.portador) return false; // no la llevas tú
    if (de === a || !this.vivos.has(a)) return false; // a ti mismo, o a un fantasma: no
    if (a === this.anterior && this.sinDevolver > 0) return false; // ¡prohibido devolverla!
    this.anterior = de;
    this.portador = a;
    this.sinDevolver = SIN_DEVOLVER;
    this.conLaBomba = 0; // la prisa vuelve a empezar
    return true;
  }

  // La velocidad de cada jugador: con la bomba, cada vez más rápido
  velocidad(jugador: string): number {
    if (jugador !== this.portador) return VELOCIDAD;
    return Math.min(VELOCIDAD_MAXIMA, VELOCIDAD * (1 + PRISA * this.conLaBomba));
  }

  // La bomba aparece en un jugador vivo al azar, con una mecha nueva
  private repartir(): void {
    const lista = [...this.vivos];
    this.portador = lista[Math.floor(this.azar() * lista.length)];
    this.anterior = null;
    this.sinDevolver = 0;
    this.conLaBomba = 0;
    const muchos = lista.length > MUCHOS_JUGADORES;
    const minima = muchos ? MECHA_MINIMA_MUCHOS : MECHA_MINIMA;
    const maxima = muchos ? MECHA_MAXIMA_MUCHOS : MECHA_MAXIMA;
    this.mecha = minima + this.azar() * (maxima - minima);
    this.fase = "jugando";
  }
}
