import { createHash } from 'node:crypto'
import { mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises'

const destination = new URL('../public/vision/', import.meta.url)
const upstream = 'https://storage.googleapis.com/mediapipe-assets/tasks/testdata/vision/'
const models = [
  { name: 'gesture_recognizer', generation: '1782184732258353', hash: 'd48562f535fd4ecd3cfea739d9663dd818eeaf6a8afb1b5e6f8f4747661f73d9' },
  { name: 'holistic_landmarker', generation: '1782184828108467', hash: 'e2dab61191e2dcd0a15f943d8e3ed1dce13c82dfa597b9dd39f562975a50c3f8' },
]
const optional = process.argv.includes('--optional')
const overrides = { gesture_recognizer: process.env.NEXT_PUBLIC_GESTURE_MODEL_URL, holistic_landmarker: process.env.NEXT_PUBLIC_HOLISTIC_MODEL_URL }
const hash = data => createHash('sha256').update(data).digest('hex')

await mkdir(destination, { recursive: true })
for (const model of models) {
  if (optional && overrides[model.name]) continue
  const target = new URL('official-' + model.name + '.task', destination)
  const existing = await readFile(target).catch(error => {
    if (error.code !== 'ENOENT') throw error
    return null
  })
  if (existing) {
    if (hash(existing) !== model.hash) throw new Error(model.name + ': delete the invalid generated file and retry')
    console.log(model.name + ': already verified')
    continue
  }
  let bytes
  try {
    const response = await fetch(upstream + model.name + '.task?generation=' + model.generation, {
      signal: AbortSignal.timeout(15_000),
      redirect: 'error',
    })
    if (!response.ok) throw new Error('HTTP ' + response.status)
    bytes = Buffer.from(await response.arrayBuffer())
  } catch (error) {
    console.warn(model.name + ': ' + error.message + (error.cause ? ' (' + error.cause.message + ')' : ''))
    if (!optional) process.exitCode = 1
    continue
  }
  try {
    if (hash(bytes) !== model.hash) throw new Error('SHA-256 does not match the MediaPipe manifest')
    const part = new URL(target.href + '.part-' + process.pid)
    try {
      await writeFile(part, bytes, { flag: 'wx' })
      await rename(part, target)
    } finally {
      await rm(part, { force: true })
    }
    console.log(model.name + ': downloaded and verified')
  } catch (error) {
    console.error(model.name + ': ' + error.message + (error.cause ? ' (' + error.cause.message + ')' : ''))
    process.exitCode = 1
  }
}
