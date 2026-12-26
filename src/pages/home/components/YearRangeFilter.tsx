import styled from '@emotion/styled'
import * as Slider from '@radix-ui/react-slider'
import type { YearRange } from '../types/place'

interface YearRangeFilterProps {
  value: YearRange
  onChange: (value: YearRange) => void
}

export const MIN_YEAR = 1000
export const MAX_YEAR = 2000

export function YearRangeFilter({ value, onChange }: YearRangeFilterProps) {
  return (
    <S_YearRange
      aria-label="Year range"
      min={MIN_YEAR}
      max={MAX_YEAR}
      step={1}
      value={[...value]}
      onValueChange={([start, end]) => onChange([start, end])}
    >
      <S_Track>
        <S_Range />
      </S_Track>
      <S_Thumb aria-label="Start year"><span aria-hidden="true">{value[0]}</span></S_Thumb>
      <S_Thumb aria-label="End year"><span aria-hidden="true">{value[1]}</span></S_Thumb>
    </S_YearRange>
  )
}

const S_YearRange = styled(Slider.Root)({
  boxSizing: 'border-box',
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  flex: '1 1 20rem',
  maxWidth: '25.5rem',
  height: 'var(--control-height)',
  paddingInline: 5,
  border: '1px solid var(--color-ink-translucent)',
  borderRadius: 999,
  touchAction: 'none',
  userSelect: 'none',

  '@media (max-width: 640px)': {
    maxWidth: 'none',
    width: '100%',
    flexBasis: '100%',
  },
})

const S_Track = styled(Slider.Track)({
  position: 'relative',
  flexGrow: 1,
  height: 10,
  overflow: 'hidden',
  borderRadius: 999,
  backgroundColor: '#999999',
})

const S_Range = styled(Slider.Range)({
  position: 'absolute',
  height: '100%',
  borderRadius: 999,
  backgroundColor: 'var(--color-ink)',
})

const S_Thumb = styled(Slider.Thumb)({
  boxSizing: 'border-box',
  display: 'grid',
  placeItems: 'center',
  width: 40,
  height: 40,
  borderRadius: '50%',
  backgroundColor: 'var(--color-ink)',
  color: 'var(--color-page)',
  fontFamily: 'var(--font-exo)',
  fontSize: 14,
  fontWeight: 400,
  lineHeight: 'normal',
  letterSpacing: 'normal',
  cursor: 'grab',

  '&:focus-visible': {
    outline: '2px solid #087dc3',
    outlineOffset: 2,
  },

  '&:active': { cursor: 'grabbing' },
})
