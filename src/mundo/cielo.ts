// El cielo de atardecer: un degradado pintado en un lienzo y puesto de fondo
import * as THREE from "three";

export function crearCielo(escena: THREE.Scene): void {
  const lienzo = document.createElement("canvas"); // una hoja en blanco de 2 × 256 píxeles
  lienzo.width = 2;
  lienzo.height = 256;
  const pincel = lienzo.getContext("2d")!; // el "pincel" para pintar en la hoja

  const degradado = pincel.createLinearGradient(0, 0, 0, 256); // de arriba abajo
  degradado.addColorStop(0, "#241640"); // arriba: violeta casi noche
  degradado.addColorStop(0.25, "#8a3d78"); // rosa oscuro
  degradado.addColorStop(0.45, "#ff8a5c"); // naranja del sol, en el horizonte
  degradado.addColorStop(1, "#ffcf87"); // abajo: amarillo suave
  pincel.fillStyle = degradado;
  pincel.fillRect(0, 0, 2, 256);

  const textura = new THREE.CanvasTexture(lienzo); // convertimos la hoja en textura
  textura.colorSpace = THREE.SRGBColorSpace; // para que los colores salgan como los escribimos
  escena.background = textura;
  escena.fog = new THREE.Fog(0xff8a5c, 35, 90); // niebla naranja: lo lejano se funde con el cielo
}
