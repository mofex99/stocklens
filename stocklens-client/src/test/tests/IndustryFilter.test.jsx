import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import IndustryFilter from '../../components/IndustryFilter'

describe('IndustryFilter Component', () => {

  it('displays the available industries', () => {
    render(
      <IndustryFilter
        industry="All"
        industries={['Technology', 'Healthcare', 'Automotive']}
        onChange={vi.fn()}
      />
    )

    expect(screen.getByRole('option', {
      name: 'Technology'
    })).toBeInTheDocument()

    expect(screen.getByRole('option', {
      name: 'Healthcare'
    })).toBeInTheDocument()
  })

  it('allows users to select an industry', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()

    render(
      <IndustryFilter
        industry="All"
        industries={['Technology', 'Healthcare']}
        onChange={onChange}
      />
    )

    await user.selectOptions(
      screen.getByLabelText(/filter by industry/i),
      'Technology'
    )

    expect(onChange).toHaveBeenCalledWith('Technology')
  })

})