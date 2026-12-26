import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent } from 'storybook/test'
import { NotificationToaster } from '../../../../components/NotificationToaster/NotificationToaster'
import { NewsletterForm } from './NewsletterForm'

const meta = {
  title: 'Newsletter/Newsletter form',
  component: NewsletterForm,
  decorators: [
    (Story) => (
      <div style={{
        boxSizing: 'border-box',
        width: 'min(600px, calc(100vw - 2rem))',
        padding: '1.5rem clamp(1rem, 8vw, 3.125rem) 1rem',
        backgroundColor: '#666',
      }}>
        <Story />
        <NotificationToaster />
      </div>
    ),
  ],
} satisfies Meta<typeof NewsletterForm>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Subscribe' })).toBeDisabled()
  },
}

export const Valid: Story = {
  play: async ({ canvas }) => {
    await userEvent.type(canvas.getByRole('textbox'), 'email@domain.com')
    await userEvent.click(canvas.getByRole('form'))
    await expect(canvas.getByRole('button', { name: 'Subscribe' })).toBeEnabled()
  },
}

export const Invalid: Story = {
  play: async ({ canvas }) => {
    const email = canvas.getByRole('textbox')
    await userEvent.type(email, 'emaildomaincom')
    await expect(email).not.toHaveAttribute('aria-invalid')
    await userEvent.click(canvas.getByRole('form'))
    await expect(email).toHaveAccessibleDescription('Please enter a valid email!')
    await expect(canvas.getByRole('button', { name: 'Subscribe' })).toBeDisabled()
  },
}

export const SubmitWithKeyboard: Story = {
  play: async ({ canvas }) => {
    const email = canvas.getByRole('textbox')
    await userEvent.tab()
    await expect(email).toHaveFocus()
    await userEvent.type(email, 'email@domain.com')
    await userEvent.keyboard('{Enter}')
    await expect(await canvas.findByText('Successfully subscribed!')).toBeVisible()
    await expect(email).toHaveValue('email@domain.com')
  },
}
