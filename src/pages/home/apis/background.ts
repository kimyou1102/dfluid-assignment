import type { BackgroundPhoto } from '../types/backgroundPhoto'
import { isBackgroundPhoto } from '../utils/backgroundPhoto'

let pendingRequest: Promise<BackgroundPhoto> | undefined

export function requestBackgroundPhoto() {
  pendingRequest ??= loadBackgroundPhoto().finally(() => {
    pendingRequest = undefined
  })

  return pendingRequest
}

async function loadBackgroundPhoto() {
  const response = await fetch('/api/background', { cache: 'no-store' })
  if (!response.ok) throw new Error('Background photo request failed')

  const photo: unknown = await response.json()
  if (!isBackgroundPhoto(photo)) throw new Error('Invalid background photo response')

  return photo
}
