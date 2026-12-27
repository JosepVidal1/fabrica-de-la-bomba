# Diario de decisiones

Cada decisión del juego, con su porqué. La versión larga, con lo que descarté en cada una, está en mi documento de decisiones.

| N.º | Decisión | Por qué |
| --- | --- | --- |
| 001 | Juego de pasarse una bomba | Reglas sencillas, muchas risas y se parece a Chispa (al revés): puedo seguir los tutoriales |
| 002 | La bomba con prisa: +5 %/s, hasta 9 m/s | Mecánica de remontada: emoción al final, como las remontadas en el último segundo |
| 003 | Gana el último que queda | Lo divertido es que le explote a tu rival en la cara: piques y risas |
| 004 | Gráficos sencillos | El profe pidió priorizar la jugabilidad |
| 005 | OpenCode 2.5.1 | La herramienta del curso (ver 018) |
| 006 | Sin modelos de pago | No quiero pagar nada extra. Quiero escribir yo el código para aprender y poder explicar cada línea en la defensa, y no quiero que una IA pueda leer y cambiar los archivos de mi ordenador. |
| 007 | Reglas con números (mecha 15–25 s, sin devolución 2 s…) | El azar da nervios; los 2 s evitan el ping-pong; todo se puede ajustar al probar |
| 008 | Lanzar la bomba | Da rabia y piques, y todos pueden hacerlo: es justo |
| 009 | Primero PC, después móvil | Más sencillo; con pocos controles, pasar al móvil será fácil |
| 010 | De 2 a 10 jugadores | Más caos y más risas (pregunta abierta: quizá 8) |
| 011 | Recompensas solo para lucirse | Todos empiezan igual: si unos ganan ventaja, los demás se frustran y no vuelven |
| 012 | Los eliminados son fantasmas que empujan | Nadie se aburre esperando; la mecha se acorta con más de 6 jugadores |
| 013 | PC, móvil y mando; consolas no | Publicar en consolas exige licencias de cada marca |
| 014 | Lanzamiento: 8 m, curva de 0,6 s, ayuda leve | Se ve venir y se puede esquivar; si fallas, lo pagas |
| 015 | Robot CC0 del tutorial y efectos baratos | Trae bailes gratis; impresionar sin bajar de 60 fps |
| 016 | 3 acciones y cámara desde arriba | Fácil de aprender; ves a todos y ves llegar la bomba |
| 017 | Escenario: la fábrica de fuegos artificiales | Torre, rampas y cajas dan sitios para huir; amarillo ayuda, rojo es peligro |
| 018 | Lo programo yo; la IA (Claude) me guía | Quiero aprender y poder defender cada línea |
| 019 | Vite + TypeScript estricto + Three.js | Las herramientas del curso; TypeScript avisa de errores antes de ejecutar |
| 020 | Bucle con paso fijo de 1/60 s | El juego va igual en todos los PCs, imprescindible en multijugador |
| 021 | Panel de fps y F3 | Medir antes de mejorar: 27 llamadas y 394 triángulos, muy dentro del presupuesto |
| 022 | GitHub con gh, repositorio público | Sin contraseñas en la Terminal; instalador comprobado con su huella SHA-256 |
| 023 | Cajas azules de 1,2 m en posiciones fijas | Se pueden saltar; neutrales (ni amarillo ni rojo); iguales para todos los jugadores |
| 024 | Sombras a 1024 px | En mi Mac la fluidez es más importante que la nitidez |
| 025 | Robot RobotExpressive con licencia CC0 | Gratis no siempre es libre: con CC0 lo puedo subir, cambiar y repartir sin pedir permiso. Trae 14 animaciones, entre ellas Death, Dance y Punch, que encajan con la bomba. Está en CREDITOS.md |
| 026 | Cámara A: desde arriba, inclinada, sigue al robot con retardo y sin ratón | Como decía el diseño: se ve a todos y quién lleva la bomba, y es más fácil apuntar los lanzamientos |
| 027 | La cámara mira hacia donde vas, con el adelanto suavizado | Deja más espacio delante para ver lo que viene. Al probarlo noté un tirón brusco al dar la vuelta, y suavizar el adelanto lo dejó en la mitad |
| 028 | Mi robot es turquesa | El rojo es peligro y el amarillo ayuda; el turquesa destaca sobre el suelo oscuro y el cielo naranja |
| 029 | La animación la decide el estado (velocidad y suelo), no las teclas | Los rivales del ordenador y los robots de otros jugadores no pulsan teclas en mi Mac, pero sí tienen velocidad: la misma regla sirve para todos |
| 030 | Todos los números de cómo se siente el juego, en src/config.ts | Para ajustar el robot o la cámara se cambia un número, sin buscarlo por el código |
| 031 | Rapier para las físicas y Vitest para las pruebas | Lo usa el curso. Choques, rampas y caídas salen sólidos sin programarlos a mano, y las reglas se comprueban solas en milisegundos |
| 032 | Lo que choca se marca con `userData.colision` y se junta en un collider de triángulos | Lo que se ve no es lo que choca. Una pieza nueva choca solo con ponerle la etiqueta |
| 033 | El robot es una cápsula con el controlador de personaje de Rapier, con `impulso` separado de `velocidad` | Con una sola variable, en la rampa el robot se frenaba cada paso un poco más hasta ir a 0,5 m/s |
| 034 | Si caes por el borde, reapareces encima de la torre | Es lo más sencillo para el hito 1. El diseño dice "al centro en 2 s": se puede ajustar más adelante |
| 035 | Los trampolines no chocan: detectan si los pisas y te lanzan a 6 m | Si chocaran, te pararías encima en vez de salir volando |
| 036 | Las reglas van en `src/reglas/partida.ts`, sin Three.js, y el azar entra desde fuera | Así se prueban sin abrir el juego, con un "dado trucado" que siempre da lo mismo |
| 037 | Los bots devuelven una `Entrada`, como un mando invisible | `Control` mueve igual a una persona que a un bot: no hace falta otro código |
| 038 | Lanzar: 8 m en curva en 0,6 s; le da a quien atraviesa por su "columna"; si falla, vuelve | Es la regla del diseño. La curva es una parábola: 0 al salir, máxima a la mitad y 0 al caer |
| 039 | El marcador es HTML encima del juego y no enseña los segundos que quedan | La tensión es no saberlo: solo avisa el parpadeo rojo, cada vez más rápido |
| 040 | Los bugs encontrados jugando se apuntan como issues (#12) para arreglarlos después | Así no se olvidan y no se mezclan con lo que estoy haciendo |
