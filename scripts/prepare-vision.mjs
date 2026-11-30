import { cp, mkdir } from 'node:fs/promises'
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const moduleFile = fileURLToPath(import.meta.resolve('@mediapipe/tasks-vision'))
const target = new URL('../public/vision/', import.meta.url)
await mkdir(target, { recursive: true })
await cp(dirname(moduleFile) + '/wasm', target, { recursive: true })

const ortFile = fileURLToPath(import.meta.resolve('onnxruntime-web/wasm'))
const ortTarget = new URL('onnx/', target)
await mkdir(ortTarget, { recursive: true })
for (const asset of ['ort-wasm-simd-threaded.mjs', 'ort-wasm-simd-threaded.wasm']) {
  await cp(dirname(ortFile) + '/' + asset, new URL(asset, ortTarget))
}

const previewSource = dirname(fileURLToPath(import.meta.resolve('@mediapipe/holistic')))
const previewTarget = new URL('preview/', target)
await mkdir(previewTarget, { recursive: true })
for (const asset of [
  'holistic.js', 'holistic.binarypb', 'pose_landmark_lite.tflite',
  'holistic_solution_packed_assets.data', 'holistic_solution_packed_assets_loader.js',
  'holistic_solution_simd_wasm_bin.data', 'holistic_solution_simd_wasm_bin.js',
  'holistic_solution_simd_wasm_bin.wasm', 'holistic_solution_wasm_bin.js',
  'holistic_solution_wasm_bin.wasm',
]) {
  await cp(previewSource + '/' + asset, new URL(asset, previewTarget))
}
