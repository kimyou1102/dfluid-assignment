import type { BackgroundPhoto } from '../src/pages/home/types/backgroundPhoto'

interface UnsplashPhoto {
  id?: string
  urls?: { raw?: string }
  user?: { name?: string; links?: { html?: string } }
  links?: { download_location?: string }
}

const UNSPLASH_ORIGIN = 'https://api.unsplash.com'
const RESPONSE_HEADERS = { 'Cache-Control': 'no-store' }

export default {
  fetch() {
    return getBackgroundResponse(process.env.UNSPLASH_ACCESS_KEY)
  },
}

export async function getBackgroundResponse(accessKey: string | undefined) {
  const key = accessKey?.trim()
  if (!key) {
    return unavailable()
  }

  const headers = { Authorization: `Client-ID ${key}` }
  const endpoint = new URL('/photos/random', UNSPLASH_ORIGIN)
  endpoint.search = new URLSearchParams({ query: 'rocky coast', orientation: 'landscape' }).toString()

  try {
    const response = await fetch(endpoint, {
      headers,
      redirect: 'error',
      signal: AbortSignal.timeout(5000),
    })

    if (!response.ok) {
      return unavailable()
    }

    const photo: UnsplashPhoto = await response.json()
    const id = photo.id
    const photographer = photo.user?.name
    const imageUrl = getUnsplashUrl(photo.urls?.raw, 'https://images.unsplash.com')
    const photographerUrl = getUnsplashUrl(photo.user?.links?.html, 'https://unsplash.com')
    const downloadUrl = getUnsplashUrl(photo.links?.download_location, UNSPLASH_ORIGIN)

    if (!id || !photographer || !imageUrl || !photographerUrl || !downloadUrl ||
      downloadUrl.pathname !== `/photos/${encodeURIComponent(id)}/download`) {
      return unavailable()
    }

    photographerUrl.searchParams.set('utm_source', 'dfluid_assignment')
    photographerUrl.searchParams.set('utm_medium', 'referral')

    const background: BackgroundPhoto = {
      id,
      imageUrl: resizeImage(imageUrl, 1680),
      mobileImageUrl: resizeImage(imageUrl, 900),
      photographer,
      photographerUrl: photographerUrl.href,
    }

    await trackSelection(downloadUrl, headers)
    return Response.json(background, { headers: RESPONSE_HEADERS })
  } catch {
    return unavailable()
  }
}

function unavailable() {
  return Response.json({ error: 'BACKGROUND_UNAVAILABLE' }, { status: 503, headers: RESPONSE_HEADERS })
}

function getUnsplashUrl(value: string | undefined, origin: string) {
  if (typeof value !== 'string') return null

  const url = URL.parse(value)
  return url?.origin === origin && !url.username && !url.password ? url : null
}

function resizeImage(imageUrl: URL, width: number) {
  const resized = new URL(imageUrl)
  resized.searchParams.set('w', String(width))
  resized.searchParams.set('auto', 'format')
  resized.searchParams.set('fit', 'max')
  resized.searchParams.set('q', '80')
  return resized.href
}

async function trackSelection(url: URL, headers: { Authorization: string }) {
  try {
    const response = await fetch(url, { headers, redirect: 'error', signal: AbortSignal.timeout(1500) })
    if (!response.ok) console.warn('Unsplash selection tracking failed:', response.status)
  } catch {
    console.warn('Unsplash selection tracking failed')
  }
}
