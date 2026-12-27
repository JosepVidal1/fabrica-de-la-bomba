# Sesión 3 · El protagonista: control, cámara y animación

**Al acabar se ve:** mi robot turquesa corre, salta y se gira por la fábrica, con la cámara desde arriba siguiéndole con suavidad. Todavía atraviesa la torre, las cajas y las rampas, y puede andar por el aire fuera del borde: eso lo arreglan las físicas de la sesión 4.

## Qué hice
1. **El modelo** (`public/modelos/robot.glb`): RobotExpressive, CC0, apuntado en `CREDITOS.md`. Antes de escribir nada, miré qué traía con `herramientas/mirar-modelo.mjs`: 3 materiales, 14 animaciones y 43 huesos.
2. **El personaje** (`src/jugador/personaje.ts`): cada robot es una copia con su propio esqueleto (`SkeletonUtils.clone`), mide 1,70 m, hace sombra y pinta su material `Main` de su color.
3. **La entrada** (`src/nucleo/entrada.ts`): teclado, ratón y mando acaban en la misma ficha `Entrada`. Saltar y la acción son pulsaciones: valen una sola vez.
4. **El movimiento** (`src/jugador/control.ts`): aceleración (frena en un instante, no de golpe), igual de rápido en diagonal (6 m/s medidos), se gira hacia donde va, salta 1,5 m y cae con gravedad sobre un suelo imaginario.
5. **Las animaciones**: reposo, andar, correr y saltar según la velocidad y si toca el suelo, con un fundido de 0,25 s entre una y otra.
6. **La cámara** (`src/mundo/camara.ts`): desde arriba, sigue al robot con retardo y mira un poco hacia donde va.
7. **Los números, juntos** (`src/config.ts`): velocidad, salto, gravedad, animaciones y cámara en un solo sitio.

## Decisiones de esta sesión
Las 025 a 030 del registro: robot CC0, cámara A, cámara que mira hacia delante sin tirones, robot turquesa, animación según el estado y números en `config.ts`.

## Tropiezos y cómo los resolví
- **El robot medía 149 m y desaparecía**: al medirlo sin colocar los huesos, la caja salía 100 veces mayor. Con `updateMatrixWorld(true)` antes de medir, mide 4,79 m y queda a 1,70 m.
- **Las copias compartirían los huesos y el color**: por eso se usa `SkeletonUtils.clone` y se copia el material antes de pintarlo.
- **El robot podía desaparecer en el borde de la pantalla**: `frustumCulled = false`.
- **La cámara daba un tirón al cambiar de sentido**: lo noté jugando. El adelanto ahora cambia despacio y el tirón es la mitad.
- **Pulsé `q` en la pestaña de Vite** y se paró el servidor: en esa pestaña no se escribe nada.

## Cómo usé la IA
Claude me explicó cada paso y me dio los archivos completos, probados antes en su copia. Yo los escribí en mi Mac, comprobé cada paso en el navegador y con `npx tsc`, hice los commits y decidí la cámara, el color y el ajuste del tirón.

## Para comprobarlo
- `npm run dev`, clic en el juego: WASD o flechas para correr, Espacio para saltar. Con mando: stick izquierdo y botón A.
- En diagonal corre igual de rápido que en recto. Al soltar, frena en un instante.
- `npx tsc` no da errores. En mi Mac va a 60 fps con la consola cerrada.
