# Instrucciones para la IA

Lee `docs/diseno.md` antes de proponer nada. Si algo no está en el folio, no se programa.

## El proyecto
- **Vite** + **TypeScript estricto** + **Three.js**. Más adelante: **Rapier** (físicas) y **Supabase Realtime** (red).
- `src/nucleo/`: el bucle · `src/mundo/`: lo que se ve · `src/ui/`: el HTML encima del juego · `src/main.ts`: solo conecta las piezas.

## Cómo se trabaja
- El código lo escribo yo, Josep. La IA explica, propone y revisa; no hace cambios sin que yo los entienda.
- Nombres y comentarios en español, sencillos: tengo que poder explicar cada línea.
- Cambios pequeños: una idea, un commit. Flujo: issue → rama → commit → push → pull request → merge → pull.
- Antes de cada commit: `npx tsc` sin errores.

## Lo que no se toca
- Nada de claves ni contraseñas en el código: van en `.env`, que está en `.gitignore`.
- Ninguna librería nueva sin preguntarme.
- Ningún modelo, textura ni sonido sin apuntar de dónde sale y su licencia.
