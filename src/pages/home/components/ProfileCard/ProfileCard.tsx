import styled from '@emotion/styled'
import type { Profile } from '../../types/profile'

interface ProfileCardProps {
  profile: Profile
}

export function ProfileCard({ profile }: ProfileCardProps) {
  return (
    <S_ProfileCard>
      <S_ProfilePhoto
        src={profile.imageSrc}
        alt={profile.imageAlt}
        width={108}
        height={108}
      />
      <S_ProfileTitle>{profile.title}</S_ProfileTitle>
      <S_ProfileDescription>{profile.description}</S_ProfileDescription>
      <S_LearnMore href={profile.learnMoreHref} aria-label={`Learn more about ${profile.title}`}>
        LEARN MORE
      </S_LearnMore>
    </S_ProfileCard>
  )
}

const S_ProfileCard = styled.li({
  minWidth: 0,
  overflowWrap: 'anywhere',
})

const S_ProfilePhoto = styled.img({
  display: 'block',
  width: 'clamp(5.5rem, 8vw, 6.75rem)',
  height: 'auto',
  aspectRatio: 1,
  borderRadius: '50%',
  objectFit: 'cover',
})

const S_ProfileTitle = styled.h2({
  margin: '2.5rem 0 0',
  fontFamily: 'var(--font-montserrat)',
  fontSize: 'var(--emphasis-title-size)',
  fontWeight: 'var(--font-bold)',
  lineHeight: 'var(--emphasis-title-line-height)',
  letterSpacing: 'var(--text-tracking)',
})

const S_ProfileDescription = styled.p({
  margin: '1.5rem 0 0',
  color: 'var(--color-text-muted)',
})

const S_LearnMore = styled.a({
  display: 'inline-block',
  marginTop: '1.5rem',
  color: 'var(--color-link)',
  fontFamily: 'var(--font-exo)',
  fontSize: 'var(--link-text-size)',
  fontWeight: 'var(--font-bold)',
  lineHeight: 'var(--link-text-line-height)',
  letterSpacing: 'var(--text-tracking)',
  textDecoration: 'none',

  '&:hover': {
    color: 'var(--color-accent-strong)',
  },

  '&:focus-visible': {
    color: 'var(--color-accent-strong)',
    outline: '2px solid currentColor',
    outlineOffset: 4,
  },
})
