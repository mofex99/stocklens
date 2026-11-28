import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import Favorites from '../../components/Favorites'

const mockStocks = [
  {
    ticker: 'AAPL',
    companyName: 'Apple Inc.',
    industry: 'Technology',
    growthRate: 25,
    peRatio: 20,
    pegRatio: 0.8
  },
  {
    ticker: 'JNJ',
    companyName: 'Johnson & Johnson',
    industry: 'Healthcare',
    growthRate: 12,
    peRatio: 18,
    pegRatio: 1.5
  }
]

describe('Favorites Component', () => {

  it('displays all favorite stocks', () => {
    render(
      <Favorites
        stocks={mockStocks}
        industry="All"
        onIndustryChange={vi.fn()}
        onRemove={vi.fn()}
      />
    )

    expect(screen.getByText(/AAPL/)).toBeInTheDocument()
    expect(screen.getByText(/JNJ/)).toBeInTheDocument()
  })

  it('displays an empty message when there are no favorites', () => {
    render(
      <Favorites
        stocks={[]}
        industry="All"
        onIndustryChange={vi.fn()}
        onRemove={vi.fn()}
      />
    )

    expect(screen.getByText(/no favorite stocks found/i))
      .toBeInTheDocument()
  })

  it('removes a favorite when the remove button is clicked', async () => {
    const user = userEvent.setup()
    const onRemove = vi.fn()

    render(
      <Favorites
        stocks={mockStocks}
        industry="All"
        onIndustryChange={vi.fn()}
        onRemove={onRemove}
      />
    )

    const removeButtons = screen.getAllByRole('button', {
      name: /remove favorite/i
    })

    await user.click(removeButtons[0])

    expect(onRemove).toHaveBeenCalledWith('AAPL')
  })

})