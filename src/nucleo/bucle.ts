// El bucle del juego: lo que se repite sin parar mientras juegas.
// La lógica avanza en pasos fijos (1/60 s) para que el juego vaya igual en todos los PCs.
export function iniciarBucle(paso: number, actualizar: (dt: number) => void, dibujar: () => void): void {
  let anterior = performance.now(); // la hora del último fotograma
  let acumulado = 0; // el tiempo que aún falta por "gastar" en pasos
  function fotograma(ahora: number): void {
    // Como mucho 0,25 s: si cambias de pestaña, el juego no da un salto enorme
    const transcurrido = Math.min((ahora - anterior) / 1000, 0.25);
    anterior = ahora;
    acumulado += transcurrido;
    // Mientras quede tiempo para un paso entero, avanzamos la lógica
    while (acumulado >= paso) { actualizar(paso); acumulado -= paso; }
    dibujar(); // pintamos una vez
    requestAnimationFrame(fotograma); // le pedimos al navegador el siguiente fotograma
  }
  requestAnimationFrame(fotograma);
}
