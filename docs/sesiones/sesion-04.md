# Sesión 4 · Físicas, reglas y rivales (hito 1)

**Fecha:** 27 de diciembre de 2026 · **Rama:** `fisicas-11` · **Issue:** #11

## Al acabar se ve
Una partida completa contra 3 rivales (Chispas, Mecha y Pólvora): cuenta atrás de 3 s, la bomba aparece en alguien al azar, se pasa tocando o lanzándola, parpadea en rojo cada vez más rápido y explota. El que la lleva cae al suelo. Gana el último y aparece el botón de revancha.

## Qué hice
1. Instalé Rapier (físicas) y Vitest (pruebas).
2. Mundo sólido: el robot choca con la torre y las cajas, sube las rampas y, si cae por el borde, reaparece encima de la torre.
3. Dos trampolines amarillos que lanzan a 6 m, con su "boing".
4. Las reglas de la bomba en un archivo aparte, sin 3D, con 9 pruebas automáticas.
5. Tres bots: persiguen si llevan la bomba, huyen si la lleva otro y no se tiran por el borde.
6. La bomba de verdad: se lanza con E, clic o mando, vuela en curva y, si falla, vuelve.
7. El marcador: cuenta atrás, quién la lleva, eliminados, ganador y revancha.

## Decisiones
De la 031 a la 040 en `docs/decisiones.md`.

## Tropiezos
- En la rampa, el robot iba a 0,5 m/s. Separé `impulso` (lo que quiere) de `velocidad` (lo que hace).
- Jugando encontré 2 bugs. Un robot se escondía debajo de la rampa y nadie lo alcanzaba (lo consultaré con mi primo). Y si un robot cae encima de otro, no le pasa la bomba (apuntado en el issue #12).

## Cómo usé la IA
Claude me propuso el código y lo probó antes en su copia, con pruebas automáticas y capturas. Yo lo pegué y lo comprobé con `npx tsc`, `npm run pruebas` y jugando en el navegador. Las pruebas de juego y los 2 bugs los encontré yo. Este cuaderno y las decisiones los redactó la IA con lo que hicimos; yo los he revisado.

## Para comprobarlo
`npm run pruebas` (9 de 9 en verde) y `npm run dev`: jugar una partida entera.
