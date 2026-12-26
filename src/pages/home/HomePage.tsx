import styled from '@emotion/styled'
import { useRef } from 'react'
import { NewsletterForm } from './components/NewsletterForm/NewsletterForm'
import { NewsletterSection } from './components/NewsletterSection/NewsletterSection'
import { NewsletterShortcut } from './components/NewsletterShortcut/NewsletterShortcut'
import { PlacesSection } from './components/PlacesSection/PlacesSection'
import { PLACES } from './constants/places'
import { ProfileGrid } from './components/ProfileGrid/ProfileGrid'
import { PROFILES, PROFILE_SECTION_TITLE } from './constants/profiles'

export function HomePage() {
  const emailRef = useRef<HTMLInputElement>(null)

  return (
      <main>
        <NewsletterShortcut emailRef={emailRef} />

        <S_ProfileSection aria-labelledby="profiles-title">
          <S_SectionContent>
            <S_ProfileSectionTitle as="h1" id="profiles-title">
              {PROFILE_SECTION_TITLE}
            </S_ProfileSectionTitle>
            <ProfileGrid profiles={PROFILES} />
          </S_SectionContent>
        </S_ProfileSection>

        <NewsletterSection>
          <NewsletterForm emailRef={emailRef} />
        </NewsletterSection>

        <PlacesSection places={PLACES} />
      </main>
  )
}

const S_Section = styled.section({
  paddingBlock: 'clamp(3rem, 8vw, 7.5rem)',
})

const S_ProfileSection = styled(S_Section)({
  paddingBlockEnd: 'clamp(3rem, 8vw, 6.875rem)',
})

const S_SectionContent = styled.div({
  boxSizing: 'border-box',
  width: '100%',
  maxWidth: 'var(--page-max-width)',
  marginInline: 'auto',
  paddingInline: 'var(--page-gutter)',
})

const S_SectionTitle = styled.h2({
  margin: 0,
  fontFamily: 'var(--font-exo)',
  fontSize: 'var(--section-title-size)',
  fontWeight: 'var(--font-regular)',
  lineHeight: 'var(--section-title-line-height)',
})

const S_ProfileSectionTitle = styled(S_SectionTitle)({
  letterSpacing: 'var(--text-tracking)',

  '@media (min-width: 640px)': {
    whiteSpace: 'pre-line',
  },
})
