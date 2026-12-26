import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { useRef } from 'react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { NewsletterForm } from '../NewsletterForm/NewsletterForm'
import { NewsletterShortcut } from './NewsletterShortcut'

const scrollIntoView = vi.fn()
let reportReached: (reached: boolean) => void

beforeEach(() => {
  // jsdom has no layout, so each test reports whether the scroll position has reached the email input.
  vi.stubGlobal('IntersectionObserver', class {
    constructor(callback: IntersectionObserverCallback) {
      reportReached = (isIntersecting) => act(() => {
        callback([{ isIntersecting } as IntersectionObserverEntry], this as unknown as IntersectionObserver)
      })
    }
    observe() {}
    disconnect() {}
  })
  HTMLElement.prototype.scrollIntoView = scrollIntoView
  mockReducedMotion(false)
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  scrollIntoView.mockReset()
})

function mockReducedMotion(matches: boolean) {
  vi.stubGlobal('matchMedia', () => ({ matches }))
}

function NewsletterWithShortcut() {
  const emailRef = useRef<HTMLInputElement>(null)
  return (
    <>
      <NewsletterShortcut emailRef={emailRef} />
      <NewsletterForm emailRef={emailRef} />
    </>
  )
}

function queryShortcut() {
  return screen.queryByRole('button', { name: 'Subscribe to newsletter' })
}

test('shows the shortcut only before the email input is reached', () => {
  render(<NewsletterWithShortcut />)
  expect(queryShortcut()).toBeNull()

  reportReached(false)
  expect(queryShortcut()).not.toBeNull()

  reportReached(true)
  expect(queryShortcut()).toBeNull()
})

test.each([
  ['smoothly', false, 'smooth'],
  ['without animation when reduced motion is preferred', true, 'auto'],
])('moves to the email input %s and focuses it', (_, reducedMotion, behavior) => {
  mockReducedMotion(reducedMotion)
  render(<NewsletterWithShortcut />)
  reportReached(false)

  fireEvent.click(queryShortcut()!)

  const email = screen.getByRole('textbox', { name: 'Subscribe to our newsletter' })
  expect(document.activeElement).toBe(email)
  expect(scrollIntoView.mock.contexts).toEqual([email])
  expect(scrollIntoView).toHaveBeenCalledWith({ behavior, block: 'center' })
})
