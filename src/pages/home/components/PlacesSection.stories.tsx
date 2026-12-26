import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent } from 'storybook/test'
import { PLACES } from '../constants/places'
import { PlacesSection } from './PlacesSection'

const meta = {
  title: 'Places/Places section',
  component: PlacesSection,
  args: { places: PLACES },
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof PlacesSection>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('article')).toHaveLength(4)
  },
}

export const ContinentFiltered: Story = {
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByText('All'))
    await userEvent.keyboard('{ArrowRight}{ArrowRight}')
    await expect(canvas.getAllByRole('article')).toHaveLength(3)
    await expect(canvas.getByRole('radio', { name: 'Europe' })).toBeChecked()
  },
}

export const CombinedFilters: Story = {
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByText('America'))
    const end = canvas.getByRole('slider', { name: 'End year' })
    end.focus()
    for (let step = 0; step < 7; step += 1) {
      await userEvent.keyboard('{PageDown}')
    }
    await expect(end).toHaveAttribute('aria-valuenow', '1930')
    await expect(canvas.getByRole('region', { name: 'No places match these filters.' })).toBeVisible()
  },
}

export const Empty: Story = {
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByText('Asia'))
    await expect(canvas.getByRole('region', { name: 'No places match these filters.' })).toBeVisible()
    await expect(canvas.getByRole('button', { name: 'Reset filters' })).toBeVisible()
  },
}
