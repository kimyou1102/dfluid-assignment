import styled from '@emotion/styled'
import { useEffect, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { requestBackgroundPhoto } from '../../apis/background'
import type { BackgroundPhoto } from '../../types/backgroundPhoto'
import { readStoredBackground, saveBackground } from '../../utils/backgroundPhoto'

interface NewsletterSectionProps {
  photoCreditContainer: HTMLDivElement | null
  children?: ReactNode
}

type BackgroundState =
  | { status: 'loading'; photo: BackgroundPhoto | null }
  | { status: 'ready'; photo: BackgroundPhoto }
  | { status: 'unavailable'; photo: null }

const UNSPLASH_LINK = 'https://unsplash.com/?utm_source=dfluid_assignment&utm_medium=referral'

export function NewsletterSection({ photoCreditContainer, children }: NewsletterSectionProps) {
  const [background, setBackground] = useState<BackgroundState>(() => ({
    status: 'loading',
    photo: readStoredBackground(),
  }))
  const { status, photo } = background
  const needsPhoto = status === 'loading' && !photo

  useEffect(() => {
    if (!needsPhoto) return

    let active = true

    requestBackgroundPhoto().then(
      (selectedPhoto) => {
        if (active) setBackground({ status: 'loading', photo: selectedPhoto })
      },
      () => {
        if (active) setBackground({ status: 'unavailable', photo: null })
      },
    )

    return () => { active = false }
  }, [needsPhoto])

  function handlePhotoLoad() {
    if (!photo || status !== 'loading') return

    const storedPhoto = readStoredBackground()
    if (storedPhoto && storedPhoto.id !== photo.id) {
      setBackground({ status: 'loading', photo: storedPhoto })
      return
    }

    if (!storedPhoto) saveBackground(photo)
    setBackground({ status: 'ready', photo })
  }

  return (
    <S_NewsletterSection aria-labelledby="newsletter-title" data-background-status={status}>
      {photo && (
        <S_Background key={photo.id}>
          <source media="(min-width: 768px)" srcSet={photo.imageUrl} />
          <S_BackgroundPhoto
            src={photo.mobileImageUrl}
            alt=""
            decoding="async"
            data-ready={status === 'ready'}
            onLoad={handlePhotoLoad}
            onError={() => setBackground({ status: 'unavailable', photo: null })}
          />
        </S_Background>
      )}

      <S_NewsletterContent>
        <S_NewsletterTitle id="newsletter-title">Sed ut perspiciatis unde omnis</S_NewsletterTitle>
        <S_NewsletterDescription>
          There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration
          in some form, by injected humour, or randomised words which don&apos;t look even slightly believable. If you
          are going to use a passage of Lorem Ipsum, you need to be sure there isn&apos;t anything embarrassing hidden
          in the middle of text. All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary.
        </S_NewsletterDescription>
        <S_Divider />
        <S_NewsletterNote>
          Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem
          aperiam, eaque ipsa quae ab illo inventore.
        </S_NewsletterNote>
        {children && <S_NewsletterFormSlot>{children}</S_NewsletterFormSlot>}
      </S_NewsletterContent>

      {status === 'ready' && photoCreditContainer && createPortal(
        <S_PhotoCredit>
          Newsletter background photo by <a href={photo.photographerUrl}>{photo.photographer}</a> on{' '}
          <a href={UNSPLASH_LINK}>Unsplash</a>
        </S_PhotoCredit>,
        photoCreditContainer,
      )}
    </S_NewsletterSection>
  )
}

const S_NewsletterSection = styled.section({
  position: 'relative',
  isolation: 'isolate',
  minHeight: '46.25rem',
  backgroundColor: '#161616',
  color: 'var(--color-page)',

  '&::before': {
    content: '""',
    position: 'absolute',
    inset: 0,
    zIndex: -1,
    backgroundColor: 'var(--color-ink-translucent)',
  },
})

const S_Background = styled.picture({
  position: 'absolute',
  inset: 0,
  zIndex: -2,
})

const S_BackgroundPhoto = styled.img({
  display: 'block',
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  objectPosition: 'center',
  visibility: 'hidden',

  '&[data-ready="true"]': {
    visibility: 'visible',
  },
})

const S_NewsletterContent = styled.div({
  boxSizing: 'border-box',
  maxWidth: 'var(--page-max-width)',
  marginInline: 'auto',
  padding: 'clamp(4rem, 9.05vw, 9.5rem) var(--page-gutter) 5rem',
  textAlign: 'center',
})

const S_NewsletterTitle = styled.h2({
  margin: 0,
  fontSize: 'var(--emphasis-title-size)',
  fontWeight: 'var(--font-bold)',
  lineHeight: 'var(--emphasis-title-line-height)',
  letterSpacing: 'var(--text-tracking)',
})

const S_NewsletterDescription = styled.p({
  margin: '1.4375rem 0 0',
  color: 'rgb(255 255 255 / 80%)',
})

const S_Divider = styled.hr({
  margin: '2rem 0',
  border: 0,
  borderTop: '1px solid rgb(255 255 255 / 50%)',
})

const S_NewsletterNote = styled.p({
  margin: 0,
  color: 'rgb(255 255 255 / 60%)',
  fontSize: '0.875rem',
  lineHeight: '1.375rem',
  letterSpacing: 'var(--text-tracking)',
})

const S_NewsletterFormSlot = styled.div({
  maxWidth: '31.25rem',
  margin: 'clamp(3rem, 7vw, 7.125rem) auto 0',
})

const S_PhotoCredit = styled.footer({
  boxSizing: 'border-box',
  maxWidth: 'var(--page-max-width)',
  marginInline: 'auto',
  padding: '1rem var(--page-gutter)',
  textAlign: 'end',
  color: 'rgb(0 0 0 / 80%)',
  fontSize: '0.875rem',
  lineHeight: '1.375rem',
  letterSpacing: 'var(--text-tracking)',
  overflowWrap: 'anywhere',

  a: {
    color: 'inherit',
    textUnderlineOffset: '0.15em',
  },
})
