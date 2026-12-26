import styled from '@emotion/styled'
import type { Place } from '../../types/place'

interface PlaceCardProps {
  place: Place
}

export const PLACE_CARD_MIN_HEIGHT = 415

// Rendered image width in the 4, 2 and 1 column layouts of PlaceGrid, without page gutters, gaps and card padding.
const IMAGE_SIZES = [
  '(min-width: 1600px) 325px',
  '(min-width: 1200px) calc(22.5vw - 55px)',
  '(min-width: 640px) calc(45vw - 50px)',
  'calc(90vw - 40px)',
].join(', ')

export function PlaceCard({ place }: PlaceCardProps) {
  return (
    <S_PlaceCard>
      <S_CardHeading>
        <S_PlaceTitle>{place.title}</S_PlaceTitle>
        <S_Year>{place.year}</S_Year>
      </S_CardHeading>
      <S_PlaceImage
        src={place.imageSrc}
        srcSet={place.imageSrcSet}
        sizes={IMAGE_SIZES}
        alt={place.imageAlt}
        width={360}
        height={227}
        loading="lazy"
        decoding="async"
      />
      <S_Description>{place.description}</S_Description>
    </S_PlaceCard>
  )
}

const S_PlaceCard = styled.article({
  boxSizing: 'border-box',
  minWidth: 0,
  minHeight: PLACE_CARD_MIN_HEIGHT,
  padding: '15px 20px 20px',
  borderRadius: 10,
  backgroundColor: 'var(--color-card)',
  fontFamily: 'var(--font-montserrat)',
  letterSpacing: 'var(--text-tracking)',
})

const S_PlaceImage = styled.img({
  display: 'block',
  width: '100%',
  height: 'auto',
  aspectRatio: '360 / 227',
  objectFit: 'cover',
  borderRadius: 5,
})

const S_CardHeading = styled.div({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'baseline',
  gap: 8,
  marginBottom: 8,
  fontSize: 'var(--control-text-size)',
  lineHeight: 'normal',

  '@media (min-width: 1200px) and (max-width: 1439px)': {
    minHeight: 38,
  },
})

const S_PlaceTitle = styled.h3({
  margin: 0,
  fontSize: 'inherit',
  fontWeight: 'var(--font-bold)',
})

const S_Year = styled.span({
  flexShrink: 0,
  fontWeight: 'var(--font-regular)',
})

const S_Description = styled.p({
  display: '-webkit-box',
  overflow: 'hidden',
  WebkitBoxOrient: 'vertical',
  WebkitLineClamp: 6,
  margin: '20px 0 0',
  color: 'var(--color-text-muted)',
  fontSize: 'var(--small-text-size)',
  fontWeight: 'var(--font-regular)',
  lineHeight: 'normal',
})
