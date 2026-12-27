// Pruebas de las reglas: se comprueban solas, sin abrir el juego (npm run pruebas)
import { describe, expect, test } from "vitest";
import { Partida } from "../src/reglas/partida";

// Un "dado trucado": siempre da 0. Así la bomba va al primero y la mecha es la mínima (15 s)
const dadoFijo = () => 0;

// Una partida de 3 que ya ha pasado la cuenta atrás: "ana" lleva la bomba
function partidaEmpezada(): Partida {
  const partida = new Partida(["ana", "bea", "carla"], dadoFijo);
  partida.avanzar(3);
  return partida;
}

describe("La bomba", () => {
  test("tras la cuenta atrás de 3 s, alguien la lleva", () => {
    const partida = new Partida(["ana", "bea"], dadoFijo);
    expect(partida.fase).toBe("cuenta");
    partida.avanzar(3);
    expect(partida.fase).toBe("jugando");
    expect(partida.portador).toBe("ana");
  });

  test("explota a los 15 s y elimina SOLO al que la lleva", () => {
    const partida = partidaEmpezada();
    expect(partida.avanzar(14.9)).toBe(null); // todavía no
    expect(partida.avanzar(0.2)).toBe("ana"); // ¡BUM!
    expect(partida.vivos.has("ana")).toBe(false);
    expect(partida.vivos.size).toBe(2);
    expect(partida.fase).toBe("pausa");
  });

  test("gana el último que queda", () => {
    const partida = new Partida(["ana", "bea"], dadoFijo);
    partida.avanzar(3);
    partida.avanzar(15);
    expect(partida.ganador).toBe("bea");
    expect(partida.fase).toBe("fin");
  });

  test("con más de 6 jugadores, la mecha es más corta (10 s)", () => {
    const partida = new Partida(["a", "b", "c", "d", "e", "f", "g"], dadoFijo);
    partida.avanzar(3);
    expect(partida.mecha).toBe(10);
  });
});

describe("Los pases", () => {
  test("solo puede pasarla quien la lleva", () => {
    const partida = partidaEmpezada();
    expect(partida.pasar("bea", "carla")).toBe(false);
    expect(partida.pasar("ana", "bea")).toBe(true);
    expect(partida.portador).toBe("bea");
  });

  test("prohibido devolverla durante 2 s", () => {
    const partida = partidaEmpezada();
    partida.pasar("ana", "bea");
    expect(partida.pasar("bea", "ana")).toBe(false); // demasiado pronto
    partida.avanzar(2);
    expect(partida.pasar("bea", "ana")).toBe(true); // ahora sí
  });

  test("no se le puede pasar a un fantasma", () => {
    const partida = partidaEmpezada();
    partida.avanzar(15); // explota ana
    partida.avanzar(3); // pausa; ahora la lleva bea
    expect(partida.pasar("bea", "ana")).toBe(false);
  });
});

describe("La prisa", () => {
  test("con la bomba, +5 % cada segundo, hasta 9 m/s", () => {
    const partida = partidaEmpezada();
    expect(partida.velocidad("ana")).toBe(6);
    partida.avanzar(4);
    expect(partida.velocidad("ana")).toBeCloseTo(7.2); // 6 × 1,20
    partida.avanzar(10);
    expect(partida.velocidad("ana")).toBe(9); // el tope
    expect(partida.velocidad("bea")).toBe(6); // sin bomba, normal
  });

  test("al pasarla, vuelves a 6 m/s", () => {
    const partida = partidaEmpezada();
    partida.avanzar(4);
    partida.pasar("ana", "bea");
    expect(partida.velocidad("ana")).toBe(6);
    expect(partida.velocidad("bea")).toBe(6); // la prisa empieza de cero
  });
});
