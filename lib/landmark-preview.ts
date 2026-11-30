import type { Holistic, Results } from '@mediapipe/holistic'
import type { Landmarks } from './sign-recognition'

const directory = '/vision/preview/'
type PreviewWindow = Window & { Holistic?: typeof Holistic }
let runtime: Promise<typeof Holistic> | undefined

function loadRuntime() {
  const host = window as PreviewWindow
  if (host.Holistic) return Promise.resolve(host.Holistic)
  runtime ??= new Promise<typeof Holistic>((resolve, reject) => {
    const script = document.createElement('script')
    const timeout = window.setTimeout(fail, 15_000)
    function fail() {
      clearTimeout(timeout)
      script.remove()
      reject(new Error('Local landmark runtime did not load'))
    }
    script.src = directory + 'holistic.js'
    script.onload = () => {
      if (!host.Holistic) { fail(); return }
      clearTimeout(timeout)
      resolve(host.Holistic)
    }
    script.onerror = fail
    document.head.append(script)
  }).catch(error => {
    runtime = undefined
    throw error
  })
  return runtime
}

export async function createLandmarkPreview(signal: AbortSignal, onResult: (landmarks: Landmarks) => void) {
  const Runtime = await loadRuntime()
  signal.throwIfAborted()
  const preview = new Runtime({ locateFile: file => directory + file })
  preview.setOptions({ modelComplexity: 0, smoothLandmarks: true, enableSegmentation: false, refineFaceLandmarks: false })
  preview.onResults((result: Results) => {
    if (signal.aborted) return
    onResult({
      poseLandmarks: result.poseLandmarks ?? [],
      faceLandmarks: result.faceLandmarks ?? [],
      leftHandLandmarks: result.leftHandLandmarks ?? [],
      rightHandLandmarks: result.rightHandLandmarks ?? [],
    })
  })
  try {
    await preview.initialize()
    signal.throwIfAborted()
    return preview
  } catch (error) {
    await preview.close().catch(() => {})
    throw error
  }
}
