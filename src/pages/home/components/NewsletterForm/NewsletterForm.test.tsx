import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'
import { NotificationToaster } from '../../../../components/NotificationToaster/NotificationToaster'
import { NewsletterForm } from './NewsletterForm'

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test('blocks invalid submission and resets validation when the input is cleared', () => {
  render(<NewsletterForm />)
  const form = screen.getByRole('form', { name: 'Subscribe to our newsletter' })
  const email = screen.getByRole('textbox', { name: 'Subscribe to our newsletter' })
  const submit = screen.getByRole('button', { name: 'Subscribe' })

  expect(submit.hasAttribute('disabled')).toBe(true)
  fireEvent.submit(form)
  expect(screen.queryByText('Successfully subscribed!')).toBeNull()

  fireEvent.change(email, { target: { value: 'emaildomaincom' } })
  fireEvent.blur(email)
  const error = screen.getByText('Please enter a valid email!')
  expect(email.getAttribute('aria-invalid')).toBe('true')
  expect(email.getAttribute('aria-describedby')).toBe(error.id)
  expect(submit.hasAttribute('disabled')).toBe(true)
  fireEvent.submit(form)
  expect(screen.queryByText('Successfully subscribed!')).toBeNull()

  fireEvent.change(email, { target: { value: '' } })
  expect(screen.queryByText(error.textContent ?? '')).toBeNull()
  expect(email.hasAttribute('aria-invalid')).toBe(false)
  expect(email.hasAttribute('aria-describedby')).toBe(false)
  expect(submit.hasAttribute('disabled')).toBe(true)
})

test('shows a success toast for a valid submission without sending a request', async () => {
  const fetchMock = vi.fn()
  vi.stubGlobal('fetch', fetchMock)
  render(<><NewsletterForm /><NotificationToaster /></>)
  const form = screen.getByRole('form', { name: 'Subscribe to our newsletter' })
  const email = screen.getByRole<HTMLInputElement>('textbox', { name: 'Subscribe to our newsletter' })
  const submit = screen.getByRole('button', { name: 'Subscribe' })

  fireEvent.change(email, { target: { value: 'email@domain.com' } })
  expect(submit.hasAttribute('disabled')).toBe(false)
  fireEvent.submit(form)

  expect(email.value).toBe('email@domain.com')
  expect(await screen.findByText('Successfully subscribed!')).toBeTruthy()
  expect(fetchMock).not.toHaveBeenCalled()

})

test.each(['test@test', 'a@b', 'first.last@test', 'test@test.c'])('rejects %s without a complete domain', (address) => {
  render(<NewsletterForm />)
  const email = screen.getByRole('textbox', { name: 'Subscribe to our newsletter' })

  fireEvent.change(email, { target: { value: address } })
  fireEvent.blur(email)

  expect(email.getAttribute('aria-invalid')).toBe('true')
  expect(screen.getByRole('button', { name: 'Subscribe' }).hasAttribute('disabled')).toBe(true)
})

test.each(['test123@test.com', 'test@test.co.kr', 'first.last+news@test.com'])('accepts %s while typing', (address) => {
  render(<NewsletterForm />)

  fireEvent.change(screen.getByRole('textbox'), { target: { value: address } })

  expect(screen.getByRole('button', { name: 'Subscribe' }).hasAttribute('disabled')).toBe(false)
})

test('waits until the input loses focus to show an error and clears it once the address is valid', () => {
  render(<NewsletterForm />)
  const email = screen.getByRole('textbox', { name: 'Subscribe to our newsletter' })

  fireEvent.change(email, { target: { value: 'test@' } })
  expect(email.hasAttribute('aria-invalid')).toBe(false)
  expect(screen.getByRole('button', { name: 'Subscribe' }).hasAttribute('disabled')).toBe(true)

  fireEvent.blur(email)
  expect(email.getAttribute('aria-invalid')).toBe('true')

  fireEvent.change(email, { target: { value: 'test@test' } })
  expect(email.getAttribute('aria-invalid')).toBe('true')

  fireEvent.change(email, { target: { value: 'test@test.com' } })
  expect(email.hasAttribute('aria-invalid')).toBe(false)

  fireEvent.change(email, { target: { value: 'test@test.' } })
  expect(email.hasAttribute('aria-invalid')).toBe(false)
})

test('shows the error when Enter is pressed with an incomplete address', () => {
  render(<NewsletterForm />)
  const email = screen.getByRole('textbox', { name: 'Subscribe to our newsletter' })

  fireEvent.change(email, { target: { value: 'test@test' } })
  expect(email.hasAttribute('aria-invalid')).toBe(false)

  fireEvent.keyDown(email, { key: 'Enter' })
  expect(email.getAttribute('aria-invalid')).toBe('true')
})
