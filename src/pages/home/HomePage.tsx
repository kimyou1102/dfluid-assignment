import styled from '@emotion/styled'
import { ProfileGrid } from './components/ProfileGrid'
import { PROFILES, PROFILE_SECTION_TITLE } from './constants/profiles'

export function HomePage() {
  return (
    <main>
      <S_ProfileSection aria-labelledby="profiles-title">
        <S_SectionContent>
          <S_ProfileSectionTitle as="h1" id="profiles-title">
            {PROFILE_SECTION_TITLE}
          </S_ProfileSectionTitle>
          <ProfileGrid profiles={PROFILES} />
        </S_SectionContent>
      </S_ProfileSection>

      <S_NewsletterSection aria-labelledby="newsletter-title">
        <S_SectionContent>
          <S_NewsletterTitle id="newsletter-title">Newsletter</S_NewsletterTitle>
        </S_SectionContent>
      </S_NewsletterSection>

      <S_Section aria-labelledby="places-title">
        <S_SectionContent>
          <S_SectionTitle id="places-title">Places</S_SectionTitle>
        </S_SectionContent>
      </S_Section>
    </main>
  )
}

const S_Section = styled.section({
  paddingBlock: 'var(--section-spacing)',
})

const S_ProfileSection = styled(S_Section)({
  paddingBlockEnd: 'min(var(--section-spacing), 6.875rem)',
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

const S_NewsletterSection = styled(S_Section)({
  backgroundColor: 'var(--color-ink)',
  color: 'var(--color-page)',
})

const S_NewsletterTitle = styled.h2({
  margin: 0,
  fontSize: 'var(--emphasis-title-size)',
  fontWeight: 'var(--font-bold)',
  lineHeight: 'var(--emphasis-title-line-height)',
})
