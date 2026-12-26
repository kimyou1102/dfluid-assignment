import styled from '@emotion/styled'
import * as Slider from '@radix-ui/react-slider'
import type { CSSProperties, KeyboardEvent } from 'react'
import type { YearRange } from '../../types/place'

interface YearRangeFilterProps {
  value: YearRange
  onChange: (value: YearRange) => void
}

export const MIN_YEAR = 1000
export const MAX_YEAR = 2000

const YEAR_MARKS = [1000, 1300, 1700, 2000] as const
const LAST_MARK_INDEX = YEAR_MARKS.length - 1
const MIN_STEPS_BETWEEN = 1

function yearToIndex(year: number) {
  return YEAR_MARKS.reduce<number>((closest, mark, index) =>
    Math.abs(mark - year) < Math.abs(YEAR_MARKS[closest] - year) ? index : closest, 0)
}

export function YearRangeFilter({ value, onChange }: YearRangeFilterProps) {
  const startIndex = yearToIndex(value[0])
  const endIndex = yearToIndex(value[1])
  const maxStartIndex = Math.max(0, endIndex - MIN_STEPS_BETWEEN)
  const minEndIndex = Math.min(LAST_MARK_INDEX, startIndex + MIN_STEPS_BETWEEN)

  function handleKeyDown(event: KeyboardEvent, thumb: 'start' | 'end') {
    const direction: Record<string, number> = {
      ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1,
      PageUp: LAST_MARK_INDEX, PageDown: -LAST_MARK_INDEX,
    }
    const current = thumb === 'start' ? startIndex : endIndex
    let next = current + (direction[event.key] ?? 0)
    if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = LAST_MARK_INDEX
    else if (!(event.key in direction)) return

    event.preventDefault()
    onChange(thumb === 'start'
      ? [YEAR_MARKS[Math.max(0, Math.min(next, maxStartIndex))], YEAR_MARKS[endIndex]]
      : [YEAR_MARKS[startIndex], YEAR_MARKS[Math.min(LAST_MARK_INDEX, Math.max(next, minEndIndex))]])
  }

  return (
    <S_YearRangeFrame>
      <S_YearRange
        aria-label="Year range"
        min={0}
        max={LAST_MARK_INDEX}
        step={1}
        minStepsBetweenThumbs={MIN_STEPS_BETWEEN}
        value={[startIndex, endIndex]}
        onValueChange={([start, end]) => onChange([YEAR_MARKS[start], YEAR_MARKS[end]])}
        style={{
          '--start-position': `${startIndex / LAST_MARK_INDEX * 100}%`,
          '--end-position': `${endIndex / LAST_MARK_INDEX * 100}%`,
        } as CSSProperties}
      >
        <S_Track>
          <S_Range />
        </S_Track>
        {YEAR_MARKS.map((year, index) => (
          <S_YearMark
            key={year}
            aria-hidden="true"
            data-year-mark={year}
            data-selected={index >= startIndex && index <= endIndex}
            data-covered={index === startIndex || index === endIndex}
            style={{ left: `${index / LAST_MARK_INDEX * 100}%` }}
          >
            {year}
          </S_YearMark>
        ))}
        <S_Thumb
          aria-label="Start year" aria-valuemin={MIN_YEAR} aria-valuemax={YEAR_MARKS[maxStartIndex]}
          aria-valuenow={YEAR_MARKS[startIndex]} onKeyDown={(event) => handleKeyDown(event, 'start')}
        ><span aria-hidden="true">{YEAR_MARKS[startIndex]}</span></S_Thumb>
        <S_Thumb
          aria-label="End year" aria-valuemin={YEAR_MARKS[minEndIndex]} aria-valuemax={MAX_YEAR}
          aria-valuenow={YEAR_MARKS[endIndex]} onKeyDown={(event) => handleKeyDown(event, 'end')}
        ><span aria-hidden="true">{YEAR_MARKS[endIndex]}</span></S_Thumb>
      </S_YearRange>
    </S_YearRangeFrame>
  )
}

const S_YearRangeFrame = styled.div({
  boxSizing: 'border-box',
  display: 'flex',
  alignItems: 'center',
  flex: '1 1 20rem',
  maxWidth: '25.5rem',
  height: 'var(--control-height)',
  paddingInline: 5,
  border: '1px solid var(--color-ink-translucent)',
  borderRadius: 999,

  '@media (max-width: 640px)': {
    maxWidth: 'none',
    width: '100%',
    flexBasis: '100%',
  },
})

const S_YearRange = styled(Slider.Root)({
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  width: 'calc(100% - 40px)',
  height: '100%',
  marginInline: 20,
  touchAction: 'none',
  userSelect: 'none',

  // Align Radix's thumb wrappers with the pointer's usable track width.
  '& > span:has([aria-label="Start year"])': { left: 'var(--start-position) !important' },
  '& > span:has([aria-label="End year"])': { left: 'var(--end-position) !important' },
})

const S_Track = styled(Slider.Track)({
  position: 'relative',
  flexGrow: 1,
  height: 10,
  overflow: 'hidden',
  borderRadius: 999,
  backgroundColor: 'var(--color-track)',
})

const S_Range = styled(Slider.Range)({
  position: 'absolute',
  height: '100%',
  borderRadius: 999,
  backgroundColor: 'var(--color-ink)',
})

const S_YearMark = styled.span({
  position: 'absolute',
  top: '50%',
  transform: 'translate(-50%, -50%)',
  display: 'grid',
  placeItems: 'center',
  width: 40,
  height: 40,
  borderRadius: '50%',
  backgroundColor: 'var(--color-track)',
  color: 'var(--color-page)',
  fontFamily: 'var(--font-exo)',
  fontSize: 'var(--small-text-size)',
  fontWeight: 'var(--font-regular)',
  lineHeight: 'normal',
  letterSpacing: 'normal',
  pointerEvents: 'none',

  '&[data-selected="true"]': { backgroundColor: 'var(--color-ink)' },
  '&[data-covered="true"]': { visibility: 'hidden' },
})

const S_Thumb = styled(Slider.Thumb)({
  position: 'relative',
  boxSizing: 'border-box',
  display: 'grid',
  placeItems: 'center',
  width: 40,
  height: 40,
  borderRadius: '50%',
  backgroundColor: 'var(--color-ink)',
  color: 'var(--color-page)',
  fontFamily: 'var(--font-exo)',
  fontSize: 'var(--small-text-size)',
  fontWeight: 'var(--font-regular)',
  lineHeight: 'normal',
  letterSpacing: 'normal',
  cursor: 'grab',

  '& > span': { pointerEvents: 'none' },

  '&:focus-visible': {
    outline: '2px solid var(--color-accent-strong)',
    outlineOffset: 2,
  },

  '&:active': { cursor: 'grabbing' },
})
