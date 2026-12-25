import type { BackgroundPhoto } from '../types/backgroundPhoto'

const STORAGE_KEY = 'newsletter-background-v1'

export function isBackgroundPhoto(value: unknown): value is BackgroundPhoto {
  if (!value || typeof value !== 'object') return false

  const photo = value as Partial<BackgroundPhoto>
  return typeof photo.id === 'string' && photo.id.length > 0 &&
    typeof photo.photographer === 'string' && photo.photographer.length > 0 &&
    hasOrigin(photo.imageUrl, 'https://images.unsplash.com') &&
    hasOrigin(photo.mobileImageUrl, 'https://images.unsplash.com') &&
    hasOrigin(photo.photographerUrl, 'https://unsplash.com')
}

function hasOrigin(value: unknown, origin: string) {
  if (typeof value !== 'string') return false

  try {
    const url = new URL(value)
    return url.origin === origin && !url.username && !url.password
  } catch {
    return false
  }
}

export function readStoredBackground() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    const photo: unknown = stored ? JSON.parse(stored) : null
    return isBackgroundPhoto(photo) ? photo : null
  } catch {
    return null
  }
}

export function saveBackground(photo: BackgroundPhoto) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(photo))
  } catch {
    // The current photo can still be displayed when storage is unavailable.
  }
}
