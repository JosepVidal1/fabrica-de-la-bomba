# Sesión 1 · La idea, la escena y el bucle

**Al acabar se ve:** un cubo amarillo que gira sobre una plataforma redonda, con sombra, y un contador de fps en la esquina.

## Qué hice
1. **Las decisiones de diseño** (001–017) y **el folio** (`docs/diseno.md`).
2. **Proyecto vacío** con Vite, TypeScript estricto y Three.js.
3. **La escena** (`src/mundo/escena.ts`): renderer, cámara desde arriba, luces con sombra, plataforma de 28 m y cubo.
4. **El bucle** (`src/nucleo/bucle.ts`): la lógica avanza a paso fijo de 1/60 s y el dibujo va aparte.
5. **El panel de fps** (`src/ui/panel.ts`).
6. **GitHub**: repositorio, README y mi primer issue → rama → pull request → merge.
7. **Las instrucciones para la IA** (`AGENTS.md`).

## Cómo usé la IA
Escribí y ejecuté yo cada paso en mi Mac. Claude me explicaba el porqué de cada línea y probaba el código antes de dármelo. Las decisiones del juego son mías.

## Tropiezos y cómo los resolví
- **Faltaba el `.gitignore`** y Git quería guardar `node_modules`: lo creé antes del primer commit.
- **La página no cargaba** (`ERR_CONNECTION_REFUSED`): Vite estaba parado. Aprendí a usar dos pestañas: una para Vite y otra para Git.
- **30 fps en mi Mac**: no era el ahorro de energía (batería al 100 %), sino la gráfica Intel. El cubo gira igual gracias al paso fijo.
- **Homebrew no instala gh en Mac Intel** (tenía que fabricarlo desde cero): usé el instalador oficial y comprobé su huella SHA-256.
- **El login de gh caducó** mientras confirmaba en GitHub: lo repetí sin pausas.

## Para comprobarlo
- `npm run dev`: el cubo gira a la misma velocidad aunque bajen los fps.
- Al cambiar el tamaño de la ventana, la imagen no se deforma.
- `npx tsc` no da errores.
