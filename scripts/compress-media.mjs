// Compresses media you drop into public/media/ so pages stay fast.
//   npm run media
// Images (jpg, jpeg, png, webp, heic, avif, tif) -> WebP, at most 1600px wide, quality 80.
// Videos (mov, mp4, m4v, webm) -> H.264 MP4, at most 1280px wide, sound kept, plus a WebP poster frame.
// Originals move to media-originals/ (not committed), so running it again only handles new files.

import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, statSync } from 'node:fs'
import { dirname, extname, join, relative } from 'node:path'
import sharp from 'sharp'
import ffmpeg from 'ffmpeg-static'
import heicConvert from 'heic-convert'

const MEDIA = 'public/media'
const ORIGINALS = 'media-originals'
const IMAGE = new Set(['.jpg', '.jpeg', '.png', '.webp', '.heic', '.heif', '.avif', '.tif', '.tiff'])
const VIDEO = new Set(['.mov', '.mp4', '.m4v', '.webm'])
const MAX_IMAGE_WIDTH = 1600
const MAX_VIDEO_WIDTH = 1280

const kb = (path) => `${Math.round(statSync(path).size / 1024)} KB`

function* files(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) yield* files(path)
    else if (!name.startsWith('.')) yield path
  }
}

/** Moves the original out of public/ and returns its new path. */
function stash(path) {
  const to = join(ORIGINALS, relative(MEDIA, path))
  mkdirSync(dirname(to), { recursive: true })
  renameSync(path, to)
  return to
}

const base = (path) => path.slice(0, -extname(path).length)

async function image(path) {
  const out = `${base(path)}.webp`
  const source = stash(path)
  // sharp can't read iPhone HEIC photos, so decode them to PNG first.
  const heic = ['.heic', '.heif'].includes(extname(source).toLowerCase())
  const input = heic ? Buffer.from(await heicConvert({ buffer: readFileSync(source), format: 'PNG' })) : source
  await sharp(input).rotate().resize({ width: MAX_IMAGE_WIDTH, withoutEnlargement: true }).webp({ quality: 80 }).toFile(out)
  console.log(`image  ${relative(MEDIA, out)}  ${kb(source)} -> ${kb(out)}`)
}

function video(path) {
  const out = `${base(path)}.mp4`
  const poster = `${base(path)}.webp`
  const source = stash(path)
  const run = (args) => {
    const result = spawnSync(ffmpeg, ['-y', '-loglevel', 'error', ...args], { stdio: 'inherit' })
    if (result.status !== 0) throw new Error(`ffmpeg failed on ${source}`)
  }
  run([
    '-i', source,
    '-vf', `scale='min(${MAX_VIDEO_WIDTH},iw)':-2`,
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '28', '-pix_fmt', 'yuv420p',
    '-c:a', 'aac', '-b:a', '96k',
    '-movflags', '+faststart',
    out,
  ])
  // Poster: a frame 1 second in (or the first frame for very short clips).
  run(['-ss', '1', '-i', out, '-frames:v', '1', '-vf', `scale='min(${MAX_IMAGE_WIDTH},iw)':-2`, `${base(path)}.poster.png`])
  const posterPng = `${base(path)}.poster.png`
  return sharp(posterPng)
    .webp({ quality: 80 })
    .toFile(poster)
    .then(() => {
      stash(posterPng)
      console.log(`video  ${relative(MEDIA, out)}  ${kb(source)} -> ${kb(out)}  (poster ${relative(MEDIA, poster)})`)
    })
}

if (!existsSync(MEDIA)) {
  console.log(`No ${MEDIA} folder.`)
  process.exit(0)
}

let done = 0
for (const path of [...files(MEDIA)]) {
  const ext = extname(path).toLowerCase()
  // Already compressed: outputs are .webp and .mp4 that have an original stashed.
  const stashed = (e) => existsSync(join(ORIGINALS, relative(MEDIA, base(path))) + e)
  if (ext === '.webp' && [...IMAGE, ...VIDEO].some(stashed)) continue
  if (ext === '.mp4' && [...VIDEO].some(stashed)) continue
  if (IMAGE.has(ext)) await image(path)
  else if (VIDEO.has(ext)) await video(path)
  else continue
  done += 1
}
console.log(done ? `Done: ${done} file(s).` : 'Nothing new to compress.')
