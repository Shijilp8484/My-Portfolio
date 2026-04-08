import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const ROOT = process.cwd()
const INPUT_DIR = path.join(ROOT, 'src', 'assets')
const OUTPUT_DIR = path.join(ROOT, 'public', 'projects')

const ALLOWED_EXT = new Set(['.png', '.jpg', '.jpeg', '.webp'])

function slugifyFilename(filename) {
  const ext = path.extname(filename)
  const base = path.basename(filename, ext)
  return (
    base
      .trim()
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^a-z0-9-_]/g, '') + ext.toLowerCase()
  )
}

async function ensureDir(dir) {
  await fs.mkdir(dir, { recursive: true })
}

async function main() {
  await ensureDir(OUTPUT_DIR)

  const entries = await fs.readdir(INPUT_DIR, { withFileTypes: true })
  const files = entries
    .filter((e) => e.isFile())
    .map((e) => e.name)
    .filter((name) => ALLOWED_EXT.has(path.extname(name).toLowerCase()))

  if (files.length === 0) {
    console.log(`[optimize:images] No images found in ${INPUT_DIR}`)
    return
  }

  console.log(`[optimize:images] Optimizing ${files.length} image(s) -> ${OUTPUT_DIR}`)

  for (const filename of files) {
    const ext = path.extname(filename).toLowerCase()
    const safeName = slugifyFilename(filename)
    const baseSafe = safeName.slice(0, -ext.length)

    const inputPath = path.join(INPUT_DIR, filename)
    const outWebp = path.join(OUTPUT_DIR, `${baseSafe}.webp`)
    const outJpg = path.join(OUTPUT_DIR, `${baseSafe}.jpg`)

    const img = sharp(inputPath, { limitInputPixels: false }).rotate()
    const resized = img.resize({
      width: 1200,
      withoutEnlargement: true,
    })

    await resized
      .clone()
      .webp({ quality: 80, effort: 4 })
      .toFile(outWebp)

    // JPG fallback (handy if you ever need it)
    await resized
      .clone()
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(outJpg)

    console.log(`- ${filename} -> ${path.basename(outWebp)} / ${path.basename(outJpg)}`)
  }

  console.log('[optimize:images] Done.')
}

main().catch((err) => {
  console.error('[optimize:images] Failed:', err)
  process.exit(1)
})


