import styled from '@emotion/styled'
import { useId, useState, type ChangeEvent, type FormEvent, type KeyboardEvent, type Ref } from 'react'
import { toast } from 'sonner'
import sendIcon from '../../../../../assets/icon-send.png'

const TOP_LEVEL_DOMAIN = /\.[a-z]{2,}$/i

interface NewsletterFormProps {
  emailRef?: Ref<HTMLInputElement>
}

export function NewsletterForm({ emailRef }: NewsletterFormProps) {
  const emailId = useId()
  const labelId = `${emailId}-label`
  const errorId = `${emailId}-error`
  const [email, setEmail] = useState({ value: '', isValid: false })
  const [showError, setShowError] = useState(false)
  const validation = email.isValid ? 'valid' : showError ? 'invalid' : 'default'
  const isInvalid = validation === 'invalid'

  function handleEmailChange(event: ChangeEvent<HTMLInputElement>) {
    const { value, validity } = event.currentTarget
    // type="email" accepts addresses such as test@test, so the domain ending is checked separately.
    const isValid = !validity.typeMismatch && TOP_LEVEL_DOMAIN.test(value)
    setEmail({ value, isValid })
    if (isValid || value === '') setShowError(false)
  }

  function showErrorIfInvalid() {
    setShowError(email.value !== '' && !email.isValid)
  }

  function handleEmailKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    // A disabled submit button also blocks the form's submit event on Enter.
    if (event.key === 'Enter') showErrorIfInvalid()
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (validation === 'valid') {
      toast.success('Successfully subscribed!', {
        style: {
          background: 'var(--color-valid)',
          borderColor: 'var(--color-valid)',
          color: 'var(--color-ink)',
        },
      })
    }
  }

  return (
    <S_NewsletterForm aria-labelledby={labelId} noValidate onSubmit={handleSubmit}>
      <S_EmailLabel htmlFor={emailId} id={labelId}>Subscribe to our newsletter</S_EmailLabel>
      <S_EmailControl data-validation={validation}>
        <S_EmailInput
          ref={emailRef}
          autoComplete="email"
          autoCapitalize="none"
          aria-describedby={isInvalid ? errorId : undefined}
          aria-invalid={isInvalid || undefined}
          id={emailId}
          name="email"
          onBlur={showErrorIfInvalid}
          onChange={handleEmailChange}
          onKeyDown={handleEmailKeyDown}
          placeholder="Enter your email"
          required
          spellCheck={false}
          type="email"
          value={email.value}
        />
        <S_SubmitButton type="submit" aria-label="Subscribe" disabled={validation !== 'valid'}>
          <S_SendIcon src={sendIcon} alt="" width={32} height={32} />
        </S_SubmitButton>
      </S_EmailControl>
      <S_Feedback>
        {isInvalid && <S_EmailError id={errorId}>Please enter a valid email!</S_EmailError>}
      </S_Feedback>
    </S_NewsletterForm>
  )
}

const S_NewsletterForm = styled.form({
  maxWidth: '31.25rem',
  marginInline: 'auto',
  color: 'var(--color-page)',
  fontFamily: 'var(--font-exo)',
  fontSize: 'var(--control-text-size)',
  fontWeight: 'var(--font-regular)',
  letterSpacing: 'var(--text-tracking)',
  lineHeight: 'normal',
})

const S_EmailLabel = styled.label({
  display: 'block',
  marginBottom: '1rem',
  fontWeight: 'var(--font-bold)',
  textAlign: 'center',
})

const S_EmailControl = styled.div({
  boxSizing: 'border-box',
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) 3.5rem',
  height: 'var(--control-height)',
  border: '1px solid var(--color-page)',
  borderRadius: '0.4375rem',
  backgroundColor: 'var(--color-input-surface)',
  backdropFilter: 'blur(5px)',

  '&[data-validation="valid"]': {
    borderColor: 'var(--color-valid)',
  },

  '&[data-validation="invalid"]': {
    borderColor: 'var(--color-invalid)',

    img: { opacity: 0.5 },
  },
})

const S_EmailInput = styled.input({
  boxSizing: 'border-box',
  minWidth: 0,
  paddingInline: '0.9375rem',
  border: 0,
  borderRadius: '0.375rem 0 0 0.375rem',
  backgroundColor: 'transparent',
  color: 'inherit',
  font: 'inherit',
  letterSpacing: 'inherit',

  '&::placeholder': { color: 'inherit', opacity: 1 },

  '&:focus-visible': {
    outline: 'none',
  },
})

const S_SubmitButton = styled.button({
  display: 'grid',
  placeItems: 'center',
  padding: 0,
  border: 0,
  borderRadius: '0 0.375rem 0.375rem 0',
  backgroundColor: 'transparent',
  color: 'inherit',
  cursor: 'pointer',

  '&:disabled': { cursor: 'default' },

  '&:focus-visible': {
    outline: '2px solid currentColor',
    outlineOffset: '-4px',
  },
})

const S_SendIcon = styled.img({
  display: 'block',
})

const S_Feedback = styled.div({
  minHeight: '1.25rem',
  marginTop: '0.625rem',
  paddingInline: '1rem',
  lineHeight: '1.25rem',
  textAlign: 'start',
})

const S_EmailError = styled.p({
  margin: 0,
  color: 'var(--color-invalid)',
})
