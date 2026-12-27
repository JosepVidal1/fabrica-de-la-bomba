// Todos los números que deciden cómo se SIENTE el juego, en un solo sitio.
// Para ajustar el robot se cambia un número aquí, sin buscarlo por el código.
import { Vector3 } from "three";

// ── El robot ─────────────────────────────────────────────
export const ALTURA_ROBOT = 1.7; // metros, como una persona
export const COLOR_JUGADOR = "#2ec4b6"; // turquesa: no se confunde con el rojo del peligro
export const FUNDIDO = 0.25; // segundos que tarda una animación en dar paso a otra
export const RAPIDEZ_ANDAR = 0.3; // m/s: a partir de aquí, anima andar
export const RAPIDEZ_CORRER = 3; // m/s: a partir de aquí, anima correr

// ── El movimiento ────────────────────────────────────────
export const VELOCIDAD = 6; // m/s: la velocidad normal del diseño
export const ACELERACION = 40; // m/s²: llega a tope en 0,15 s (un instante, no hielo)
export const RAPIDEZ_GIRO = 12; // cuanto mayor, antes se gira hacia donde va
export const GRAVEDAD = 20; // m/s²: el doble que la real, para que el salto no flote
export const ALTURA_SALTO = 1.5; // metros, como dice el diseño

// ── La cámara A ──────────────────────────────────────────
export const CAMARA_DESPLAZAMIENTO = new Vector3(0, 14, 10); // arriba y detrás del robot
export const CAMARA_SUAVIDAD = 3; // cuanto mayor, menos retardo
export const CAMARA_ADELANTO = 0.3; // segundos: mira hacia donde VAS a estar
export const CAMARA_SUAVIDAD_ADELANTO = 1.5; // el adelanto cambia despacio: sin tirones

// ── Las físicas ──────────────────────────────────────────
export const RADIO_CAPSULA = 0.4; // m: lo ancho del robot para chocar
export const ALTURA_ESCALON = 0.35; // m: sube solo escalones más bajos que esto
export const PENDIENTE_MAXIMA = 45; // grados: las rampas (25°) se suben; una pared, no
export const ALTURA_CAIDA = -12; // m: si cae por debajo, vuelve a aparecer
export const PUNTO_REAPARICION = new Vector3(0, 6, 0); // encima de la torre: cae sobre ella

// ── Los trampolines ──────────────────────────────────────
export const ALTURA_TRAMPOLIN = 6; // m: lo alto que te lanza (el salto normal es 1,5)
export const RADIO_TRAMPOLIN = 1; // m: lo ancho de la plataforma amarilla

// ── Las reglas de la bomba (docs/diseno.md) ──────────────
export const CUENTA_ATRAS = 3; // s: "3, 2, 1…" antes de empezar
export const PAUSA_EXPLOSION = 3; // s: respiro después de cada explosión
export const MECHA_MINIMA = 15; // s: lo mínimo que tarda en explotar
export const MECHA_MAXIMA = 25; // s: lo máximo
export const MUCHOS_JUGADORES = 6; // si hay MÁS de 6, la mecha es más corta…
export const MECHA_MINIMA_MUCHOS = 10; // …entre 10…
export const MECHA_MAXIMA_MUCHOS = 18; // …y 18 s
export const SIN_DEVOLVER = 2; // s: no puedes devolverla a quien te la pasó
export const PRISA = 0.05; // con la bomba, +5 % de velocidad cada segundo…
export const VELOCIDAD_MAXIMA = 9; // …hasta 9 m/s

// ── Los rivales ──────────────────────────────────────────
export const DISTANCIA_PASE = 1.2; // m: a menos de esto, tocas a otro y le pasas la bomba
export const DISTANCIA_PELIGRO = 8; // m: un bot huye si el de la bomba está más cerca que esto
export const RADIO_SEGURO = 10.5; // m: más allá, el bot vuelve hacia el centro para no caerse

// ── La bomba y el lanzamiento ────────────────────────────
export const DISTANCIA_LANZAMIENTO = 8; // m: hasta dónde llega
export const DURACION_LANZAMIENTO = 0.6; // s: lo que tarda en el aire
export const ALTURA_LANZAMIENTO = 1.5; // m: lo alta que es la curva (más, y pasaría por encima de las cabezas)
export const RADIO_ATRAPAR = 0.8; // m: si la bomba pasa así de cerca de alguien (de lado), le da
