import styled from '@emotion/styled'
import { useId } from 'react'
import type { ContinentFilterValue } from '../../types/place'

interface ContinentFilterProps {
  value: ContinentFilterValue
  onChange: (value: ContinentFilterValue) => void
}

const options: readonly { value: ContinentFilterValue; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'asia', label: 'Asia' },
  { value: 'europe', label: 'Europe' },
  { value: 'america', label: 'America' },
  { value: 'oceania', label: 'Oceania' },
]

export function ContinentFilter({ value, onChange }: ContinentFilterProps) {
  const name = useId()

  return (
    <S_ContinentFilter role="radiogroup" aria-label="Continent">
      {options.map((option) => (
        <S_Option key={option.value}>
          <S_Radio
            checked={value === option.value}
            name={name}
            onChange={() => onChange(option.value)}
            type="radio"
            value={option.value}
          />
          <S_OptionLabel>{option.label}</S_OptionLabel>
        </S_Option>
      ))}
    </S_ContinentFilter>
  )
}

const S_ContinentFilter = styled.div({
  boxSizing: 'border-box',
  display: 'flex',
  alignItems: 'center',
  width: '25.5rem',
  maxWidth: '100%',
  minHeight: 'var(--control-height)',
  padding: 5,
  border: '1px solid var(--color-ink-translucent)',
  borderRadius: 999,
  fontFamily: 'var(--font-exo)',
  fontSize: 'var(--control-text-size)',
  lineHeight: 'normal',
  letterSpacing: 'var(--text-tracking)',

  '@media (max-width: 480px)': {
    width: '100%',
    justifyContent: 'space-between',
    padding: 3,
  },
})

const S_Option = styled.label({
  position: 'relative',
  flex: '1 1 auto',
  cursor: 'pointer',

  '@media (max-width: 480px)': {
    flex: '1 1 auto',
    textAlign: 'center',
  },
})

const S_Radio = styled.input({
  position: 'absolute',
  width: 1,
  height: 1,
  overflow: 'hidden',
  clipPath: 'inset(50%)',
  whiteSpace: 'nowrap',
})

const S_OptionLabel = styled.span({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: 40,
  paddingInline: 16,
  borderRadius: 999,

  'input:checked + &': {
    backgroundColor: 'var(--color-ink)',
    color: 'var(--color-page)',
  },

  'input:focus-visible + &': {
    outline: '2px solid var(--color-accent-strong)',
    outlineOffset: 2,
  },

  '@media (max-width: 480px)': {
    paddingInline: 6,
    fontSize: 'var(--small-text-size)',
  },
})
