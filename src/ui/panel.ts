// El panel: un recuadro en la esquina con las imágenes por segundo (fps).
// Con F3 enseña también las llamadas de dibujo y los triángulos.
// Presupuesto del curso: menos de 200 llamadas y 300 000 triángulos.
import type * as THREE from "three";

export function crearPanel(renderer: THREE.WebGLRenderer): () => void {
  const caja = document.createElement("div"); // una caja de texto nueva
  caja.style.cssText =
    "position:fixed;top:8px;left:8px;padding:6px 10px;border-radius:6px;" +
    "background:rgba(0,0,0,.55);color:#fff;font:13px monospace;white-space:pre";
  document.body.appendChild(caja); // la pegamos encima del juego

  let detalles = false; // ¿se ven las llamadas y los triángulos?
  window.addEventListener("keydown", (tecla) => {
    if (tecla.key === "F3") {
      tecla.preventDefault(); // que el navegador no haga su acción de F3
      detalles = !detalles; // si estaba apagado se enciende, y al revés
    }
  });

  let imagenes = 0; // imágenes dibujadas desde la última medida
  let inicio = performance.now(); // cuándo empezamos a contar
  let fps = 0;

  // Esta función se llama una vez por cada imagen dibujada
  return () => {
    imagenes++;
    const ahora = performance.now();
    if (ahora - inicio >= 500) { // cada medio segundo, calculamos
      fps = Math.round((imagenes * 1000) / (ahora - inicio));
      imagenes = 0;
      inicio = ahora;
    }
    const info = renderer.info.render; // lo que costó dibujar la última imagen
    caja.textContent = detalles
      ? `${fps} fps\n${info.calls} llamadas de dibujo\n${info.triangles} triángulos`
      : `${fps} fps · F3 más datos`;
  };
}
