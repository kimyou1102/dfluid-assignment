import styled from '@emotion/styled'
import { useEffect, useState, type RefObject } from 'react'

interface NewsletterShortcutProps {
  emailRef: RefObject<HTMLInputElement | null>
}

export function NewsletterShortcut({ emailRef }: NewsletterShortcutProps) {
  const [isEmailBelow, setIsEmailBelow] = useState(false)

  useEffect(() => {
    const email = emailRef.current
    if (!email) return

    // The large top margin counts an input above the screen as reached, even after a fast scroll past it.
    const observer = new IntersectionObserver(
      (entries) => setIsEmailBelow(!entries[entries.length - 1].isIntersecting),
      { rootMargin: '100000px 0px 0px 0px' },
    )
    observer.observe(email)

    return () => observer.disconnect()
  }, [emailRef])

  function moveToEmail() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    emailRef.current?.focus({ preventScroll: true })
    emailRef.current?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' })
  }

  if (!isEmailBelow) return null

  return (
    <S_ShortcutButton type="button" aria-label="Subscribe to newsletter" onClick={moveToEmail}>
      Subscribe <span aria-hidden="true">↓</span>
    </S_ShortcutButton>
  )
}

const S_ShortcutButton = styled.button({
  position: 'fixed',
  right: 'var(--page-gutter)',
  bottom: '1rem',
  zIndex: 1,
  minHeight: '3rem',
  paddingInline: '1.25rem',
  border: '1px solid var(--color-page)',
  borderRadius: 999,
  backgroundColor: 'var(--color-ink)',
  color: 'var(--color-page)',
  fontFamily: 'var(--font-exo)',
  fontSize: 'var(--control-text-size)',
  fontWeight: 'var(--font-bold)',
  letterSpacing: 'var(--text-tracking)',
  cursor: 'pointer',

  '@media (min-width: 640px)': {
    display: 'none',
  },

  '&:focus-visible': {
    outline: '2px solid var(--color-accent-strong)',
    outlineOffset: 3,
  },
})
