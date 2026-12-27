/**
 * Versiones chicas de las capturas del sistema (public/producto/NN-nombre.webp, de 2200 px de ancho): -800 y -1400.
 * La página las ofrece con srcset y el navegador baja la que le sirve; en el teléfono, la de 2200 pesaba el triple
 * sin verse mejor (27/12/2026).
 *
 * Correrlo cada vez que cambia una captura:  node scripts/capturas-livianas.mjs
 * Usa sharp, que ya viene con Astro. Las versiones se guardan en el repositorio junto a la original.
 */
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const DIR = path.join(path.dirname(new URL(import.meta.url).pathname), '..', 'public', 'producto')
export const ANCHOS = [800, 1400]

const originales = fs.readdirSync(DIR).filter((f) => /^\d\d-[a-z0-9-]+\.webp$/.test(f) && !/-\d{3,4}\.webp$/.test(f))
let hechas = 0
for (const f of originales) {
  for (const ancho of ANCHOS) {
    const destino = path.join(DIR, f.replace(/\.webp$/, `-${ancho}.webp`))
    if (fs.existsSync(destino) && fs.statSync(destino).mtimeMs >= fs.statSync(path.join(DIR, f)).mtimeMs) continue
    await sharp(path.join(DIR, f)).resize({ width: ancho }).webp({ quality: 80 }).toFile(destino)
    hechas++
  }
}
console.log(`${originales.length} capturas, ${hechas} versiones nuevas`)
