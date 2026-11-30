import type { NextConfig } from 'next'
import { existsSync } from 'node:fs'
import { join } from 'node:path'

function localModel(variable: string, file: string) {
  const configured = process.env[variable]
  if (configured) return { [variable]: configured }
  if (existsSync(join(process.cwd(), 'public', 'vision', file))) return { [variable]: '/vision/' + file }
  return {}
}
const config: NextConfig = {
  reactStrictMode: true,
  env: {
    ...localModel('NEXT_PUBLIC_GESTURE_MODEL_URL', 'official-gesture_recognizer.task'),
    ...localModel('NEXT_PUBLIC_HOLISTIC_MODEL_URL', 'official-holistic_landmarker.task'),
  },
  async headers() {
    return [{ source: '/:path*', headers: [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Permissions-Policy', value: 'camera=(self), microphone=(self), geolocation=()' },
      { key: 'X-Frame-Options', value: 'DENY' },
    ] }]
  },
}
export default config
