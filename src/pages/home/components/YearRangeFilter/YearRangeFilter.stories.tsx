import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { fn } from 'storybook/test'
import type { YearRange } from '../../types/place'
import { YearRangeFilter } from './YearRangeFilter'

const meta = {
  title: 'Places/Year range filter',
  component: YearRangeFilter,
  args: { value: [1000, 2000], onChange: fn() },
  parameters: { layout: 'centered' },
} satisfies Meta<typeof YearRangeFilter>

export default meta
type Story = StoryObj<typeof meta>

function InteractiveRange({ initialValue }: { initialValue: YearRange }) {
  const [value, setValue] = useState(initialValue)

  return (
    <div style={{ display: 'flex', width: 408, maxWidth: '100%' }}>
      <YearRangeFilter value={value} onChange={setValue} />
    </div>
  )
}

export const FullRange: Story = {
  render: ({ value }) => <InteractiveRange initialValue={value} />,
}

export const ReferenceRange: Story = {
  args: { value: [1000, 1300] },
  render: ({ value }) => <InteractiveRange initialValue={value} />,
}
