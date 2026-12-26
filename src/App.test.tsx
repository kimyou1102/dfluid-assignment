import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, expect, test } from 'vitest'
import { App } from './App'

afterEach(cleanup)

test('presents the three named sections in page order', () => {
  render(<App />)

  const main = within(screen.getByRole('main'))
  expect(main.getAllByRole('region')).toEqual([
    main.getByRole('region', { name: /^Snap photos and share like\s+never before$/ }),
    main.getByRole('region', { name: 'Sed ut perspiciatis unde omnis' }),
    main.getByRole('region', { name: 'Duis tincidunt ut ligula vitae mollis.' }),
  ])
})
