import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { StrictMode } from 'react'
import { afterEach, expect, test, vi } from 'vitest'
import { HomePage } from './HomePage'

const storageKey = 'newsletter-background-v1'
const photo = {
  id: 'a-random-coast',
  imageUrl: 'https://images.unsplash.com/photo-coast?ixid=example&w=1680',
  mobileImageUrl: 'https://images.unsplash.com/photo-coast?ixid=example&w=900',
  photographer: 'Example Photographer',
  photographerUrl: 'https://unsplash.com/@photographer?utm_medium=referral',
}

afterEach(() => {
  cleanup()
  localStorage.clear()
  vi.unstubAllGlobals()
})

function getNewsletterSection() {
  return screen.getByRole('region', { name: 'Sed ut perspiciatis unde omnis' })
}

function getBackgroundImage() {
  return getNewsletterSection().querySelector('picture img')
}

test('saves the photo after it loads and uses the same photo on re-entry', async () => {
  const fetchMock = vi.fn().mockResolvedValueOnce(Response.json(photo))
  vi.stubGlobal('fetch', fetchMock)
  const renderPage = () => render(<StrictMode><HomePage /></StrictMode>)

  const firstVisit = renderPage()
  const image = await waitFor(() => {
    const image = getBackgroundImage()
    expect(image).not.toBeNull()
    return image!
  })
  expect(fetchMock).toHaveBeenCalledTimes(1)
  expect(fetchMock).toHaveBeenCalledWith('/api/background', expect.any(Object))
  expect(localStorage.getItem(storageKey)).toBeNull()

  const email = screen.getByRole<HTMLInputElement>('textbox', { name: 'Subscribe to our newsletter' })
  fireEvent.change(email, { target: { value: 'email@domain.com' } })
  fireEvent.load(image)
  expect(JSON.parse(localStorage.getItem(storageKey) ?? 'null')).toEqual(photo)
  expect(email.value).toBe('email@domain.com')
  expect(screen.getByRole('link', { name: photo.photographer }).getAttribute('href')).toBe(photo.photographerUrl)
  expect(screen.getByRole('link', { name: 'Unsplash' }).getAttribute('href')).toContain('utm_source=dfluid_assignment')

  firstVisit.unmount()
  renderPage()
  expect(getBackgroundImage()?.getAttribute('src')).toBe(image.getAttribute('src'))
  expect(fetchMock).toHaveBeenCalledTimes(1)
})

test('retries on the next visit when the first request or image load fails', async () => {
  const fetchMock = vi.fn()
    .mockResolvedValueOnce(new Response(null, { status: 503 }))
    .mockResolvedValueOnce(Response.json(photo))
    .mockResolvedValueOnce(Response.json(photo))
  vi.stubGlobal('fetch', fetchMock)

  const firstVisit = render(<HomePage />)
  await waitFor(() => expect(getNewsletterSection().getAttribute('data-background-status')).toBe('unavailable'))
  expect(localStorage.getItem(storageKey)).toBeNull()
  firstVisit.unmount()

  const secondVisit = render(<HomePage />)
  const image = await waitFor(() => {
    const image = getBackgroundImage()
    expect(image).not.toBeNull()
    return image!
  })
  fireEvent.error(image)
  expect(getBackgroundImage()).toBeNull()
  expect(localStorage.getItem(storageKey)).toBeNull()
  secondVisit.unmount()

  render(<HomePage />)
  await waitFor(() => expect(getBackgroundImage()).not.toBeNull())
  expect(fetchMock).toHaveBeenCalledTimes(3)
})

test('requests a new photo if the stored selection is malformed', async () => {
  localStorage.setItem(storageKey, 'invalid JSON')
  const fetchMock = vi.fn().mockResolvedValueOnce(Response.json(photo))
  vi.stubGlobal('fetch', fetchMock)

  render(<HomePage />)

  await waitFor(() => expect(getBackgroundImage()).not.toBeNull())
  expect(fetchMock).toHaveBeenCalledTimes(1)
})
