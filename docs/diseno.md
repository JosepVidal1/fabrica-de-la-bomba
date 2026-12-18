# La fábrica de la bomba · Diseño en una página

> Si algo no está en este folio, no se programa.

## La idea

Un pilla-pilla con una bomba, en 3D y multijugador, que se juega en el navegador.
Una fábrica de fuegos artificiales flota en el cielo al atardecer. Uno de los robots lleva una bomba encendida.
Quien la lleva quiere pasársela a otro antes de que le explote en la cara. Gana el último que queda.

| Pregunta | Respuesta |
| --- | --- |
| Tipo de juego | Pasarse una bomba en una plataforma flotante. |
| Qué hago cada 10 segundos | Si tengo la bomba, persigo a alguien para pasársela, y cada vez corro más rápido. Si no la tengo, huyo sin caerme. |
| Cómo se gana | Si la bomba te explota encima, quedas fuera. Gana el último que queda. |

## El bucle de juego

1. Una cuenta atrás de 3 segundos y la bomba aparece en un jugador al azar.
2. Quien la lleva persigue a los demás; los demás huyen, saltan y se esconden.
3. La bomba pasa de mano tocando o lanzándola.
4. Explota: el que la llevaba se convierte en fantasma. Pausa de 3 segundos.
5. Se repite hasta que queda uno. Podio, baile y «¡Revancha!» en 5 segundos.

## Las reglas, con números

| Regla | Valor |
| --- | --- |
| Jugadores por partida | De 2 a 10 |
| Quién empieza con la bomba | Un jugador al azar |
| Tiempo hasta que explota | Al azar entre 15 y 25 s (entre 10 y 18 s con más de 6 jugadores) |
| Aviso | Parpadea cada vez más rápido; muestra el número los últimos 5 s |
| Pasar la bomba | Tocando a otro (a menos de 1,2 m) o lanzándola |
| Lanzamiento | Hasta 8 m, en curva, 0,6 s de vuelo, con una pequeña ayuda al apuntar |
| Si fallo el lanzamiento | La bomba vuelve a mí |
| Espera entre lanzamientos | 1,5 s |
| Prohibido devolverla | 2 s sin poder recibirla de quien te la pasó |
| Velocidad normal | 6 m/s |
| La prisa | Con la bomba, +5 % cada segundo, hasta 9 m/s. Al pasarla, vuelves a 6 m/s |
| Salto | 1,5 m |
| Si te caes | Vuelves al centro en 2 s y la bomba sigue contando |
| Explosión | Elimina solo al que la lleva |
| Fantasmas | No pueden llevar la bomba; empujan cada 3 s |
| Pausa entre explosiones | 3 s |
| Revancha | 5 s después del podio |
| Recompensas | Solo para lucirse: bailes, colores y títulos. Nunca dan ventaja |

## Los controles

Solo tres acciones. El botón de acción lanza la bomba si la llevas y empuja si eres un fantasma.

| Acción | Teclado y ratón | Mando | Móvil |
| --- | --- | --- | --- |
| Moverse | WASD o flechas | Stick izquierdo | Joystick a la izquierda |
| Saltar | Espacio | A | Botón a la derecha |
| Acción | Clic izquierdo o E | X | Botón a la derecha |
| Menú | Esc | Start | Icono ☰ |

La cámara mira desde arriba, inclinada, y sigue a tu robot. No hay que moverla.

## El escenario: la fábrica de fuegos artificiales

| Elemento | Qué hace |
| --- | --- |
| Plataforma redonda de 28 m | Sin muro en el borde: te puedes caer |
| Torre central con 2 rampas | Desde arriba se lanza mejor, pero todos van a por ti |
| Cajas de petardos | Para esconderse y cortar lanzamientos |
| 2 trampolines amarillos | Te lanzan muy alto para escapar |
| 4 islas con puentes estrechos | Zonas para huir, con riesgo de caerse |
| Barredora roja | Gira por el borde; hay que saltarla |
| Duelo final | Con 2 jugadores, los puentes se recogen |

Regla de colores: **amarillo te ayuda, rojo es peligro.**

## La red (se programa en la sesión 5)

- **Cada jugador** simula su robot y envía su posición 15 veces por segundo.
- **El anfitrión** (el más antiguo de la sala) ejecuta las reglas: quién lleva la bomba, la cuenta atrás, los pases y las explosiones. Envía el estado 5 veces por segundo. Si se va, lo hereda el siguiente.
- **Los demás robots** se dibujan interpolados, 100 ms en el pasado.
- **Mensajes**: `posicion`, `lanzar`, `estado`, `explosion`, `fin`.

## Filtro de alcance

| Mínimo jugable (sesión 4) | Versión 1.0 (sesión 8) | Fuera |
| --- | --- | --- |
| Plataforma, torre, rampas y cajas | Salas en red con código de 4 letras, de 2 a 10 jugadores | Consolas |
| Trampolines | Fantasmas que empujan | Varios escenarios |
| Un robot que corre y salta | Islas con puentes, barredora y duelo final | Chat |
| La bomba: cuenta atrás, prisa, pasar tocando y lanzando | Fuegos artificiales y efectos de explosión | Dinero, tienda o cajas de premios |
| La explosión elimina; gana el último | Podio con bailes y revancha | Recompensas que den ventaja |
| Rivales del ordenador para probar solo | Bailes y títulos desbloqueables, ranking guardado | Que la explosión lance a todos por los aires |
| Marcador y pantalla final | Sonido, mando, móvil y calidad automática | Bomba invisible |
| | Si sobra tiempo: la bomba crece al final | Servidor propio que arbitre |

## Preguntas abiertas

- ¿Máximo 10 u 8 jugadores? Se decide al probar en clase: si con 10 hay demasiado caos o la red va lenta, se baja a 8.
