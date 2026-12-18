// El panel: un recuadro en la esquina que dice cuántas imágenes por segundo (fps) dibujamos
export function crearPanel(): () => void {
  const caja = document.createElement("div"); // una caja de texto nueva
  caja.style.cssText =
    "position:fixed;top:8px;left:8px;padding:6px 10px;border-radius:6px;" +
    "background:rgba(0,0,0,.55);color:#fff;font:13px monospace";
  document.body.appendChild(caja); // la pegamos encima del juego

  let imagenes = 0; // imágenes dibujadas desde la última medida
  let inicio = performance.now(); // cuándo empezamos a contar

  // Esta función se llama una vez por cada imagen dibujada
  return () => {
    imagenes++;
    const ahora = performance.now();
    if (ahora - inicio >= 500) { // cada medio segundo, calculamos
      caja.textContent = `${Math.round((imagenes * 1000) / (ahora - inicio))} fps`;
      imagenes = 0;
      inicio = ahora;
    }
  };
}
