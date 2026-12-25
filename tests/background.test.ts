// @vitest-environment node

import { afterEach, expect, test, vi } from 'vitest'
import background from '../api/background'

const photo = {
  id: 'coast-photo',
  urls: { raw: 'https://images.unsplash.com/photo-123?ixid=sample' },
  user: { name: 'Example Photographer', links: { html: 'https://unsplash.com/@photographer' } },
  links: { download_location: 'https://api.unsplash.com/photos/coast-photo/download?ixid=sample' },
}

afterEach(() => {
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
})

test('returns an attributed random landscape photo and tracks its selection once', async () => {
  vi.stubEnv('UNSPLASH_ACCESS_KEY', 'test-access-key')
  const fetchMock = vi.fn()
    .mockResolvedValueOnce(Response.json(photo))
    .mockResolvedValueOnce(Response.json({ url: 'https://images.unsplash.com/photo-123' }))
  vi.stubGlobal('fetch', fetchMock)

  const response = await background.fetch()
  expect(response.status).toBe(200)
  expect(response.headers.get('cache-control')).toBe('no-store')
  const result = await response.json()
  expect(result).toMatchObject({ id: photo.id, photographer: photo.user.name })
  expect(new URL(result.imageUrl).searchParams.get('ixid')).toBe('sample')
  expect(new URL(result.mobileImageUrl).searchParams.get('w')).toBe('900')
  expect(new URL(result.photographerUrl).searchParams.get('utm_medium')).toBe('referral')

  const [[searchUrl, searchOptions], [downloadUrl, downloadOptions]] = fetchMock.mock.calls
  expect(new URL(searchUrl).pathname).toBe('/photos/random')
  expect(new URL(searchUrl).searchParams.get('orientation')).toBe('landscape')
  expect(searchOptions.headers.Authorization).toBe('Client-ID test-access-key')
  expect(String(downloadUrl)).toBe(photo.links.download_location)
  expect(downloadOptions.headers.Authorization).toBe('Client-ID test-access-key')
  expect(fetchMock).toHaveBeenCalledTimes(2)
})

test('returns a non-cacheable unavailable response when the key is missing', async () => {
  vi.stubEnv('UNSPLASH_ACCESS_KEY', '')
  const fetchMock = vi.fn()
  vi.stubGlobal('fetch', fetchMock)

  const response = await background.fetch()

  expect(response.status).toBe(503)
  expect(response.headers.get('cache-control')).toBe('no-store')
  await expect(response.json()).resolves.toEqual({ error: 'BACKGROUND_UNAVAILABLE' })
  expect(fetchMock).not.toHaveBeenCalled()
})

test.each([429, 503])('returns unavailable when Unsplash returns %s', async (status) => {
  vi.stubEnv('UNSPLASH_ACCESS_KEY', 'test-access-key')
  const fetchMock = vi.fn().mockResolvedValueOnce(new Response(null, { status }))
  vi.stubGlobal('fetch', fetchMock)

  const response = await background.fetch()

  expect(response.status).toBe(503)
  expect(fetchMock).toHaveBeenCalledTimes(1)
})

test('rejects an unexpected tracking URL without sending the access key to it', async () => {
  vi.stubEnv('UNSPLASH_ACCESS_KEY', 'test-access-key')
  const unsafePhoto = { ...photo, links: { download_location: 'https://example.com/download' } }
  const fetchMock = vi.fn().mockResolvedValueOnce(Response.json(unsafePhoto))
  vi.stubGlobal('fetch', fetchMock)

  expect((await background.fetch()).status).toBe(503)
  expect(fetchMock).toHaveBeenCalledTimes(1)
})
