// Mira qué trae un modelo .glb sin abrir el juego
import { readFileSync } from "node:fs";

const ruta = process.argv[2] ?? "public/modelos/robot.glb";
const datos = readFileSync(ruta);

// Un .glb es una caja: 20 bytes de etiquetas y luego un texto JSON
const largoJson = datos.readUInt32LE(12);
const json = JSON.parse(datos.subarray(20, 20 + largoJson).toString("utf8"));

console.log("Materiales:", json.materials.map((m) => m.name).join(", "));
console.log("Animaciones:", json.animations.length);
for (const a of json.animations) console.log(" -", a.name);
console.log("Huesos:", json.skins[0].joints.length);
