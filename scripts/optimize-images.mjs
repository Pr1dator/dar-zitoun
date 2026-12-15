// Resizes and compresses public/images/*.jpg, then writes a .webp next to each.
// Safe to run twice: the JPEG pass only shrinks what is already there.
// Run with: npm run images
import { readdir, readFile, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const dir = path.resolve('public/images')
const files = (await readdir(dir)).filter((file) => /\.(jpe?g)$/i.test(file))

if (files.length === 0) {
  console.log('[images] nothing to do')
  process.exit(0)
}

for (const file of files) {
  const input = path.join(dir, file)
  const before = (await stat(input)).size
  // Pass a Buffer, not a path: libvips can fail to open OneDrive-backed files.
  const source = await readFile(input)
  const pipeline = sharp(source).rotate().resize({ width: 1600, withoutEnlargement: true })

  const webp = await pipeline.clone().webp({ quality: 78 }).toBuffer()
  await writeFile(input.replace(/\.(jpe?g)$/i, '.webp'), webp)

  const jpeg = await pipeline.clone().jpeg({ quality: 80, mozjpeg: true }).toBuffer()
  if (jpeg.length < before) {
    await writeFile(input, jpeg)
  }

  const after = (await stat(input)).size
  const kb = (bytes) => `${Math.round(bytes / 1024)} kB`
  console.log(`[images] ${file}: jpg ${kb(before)} -> ${kb(after)}, webp ${kb(webp.length)}`)
}

console.log('[images] done')
