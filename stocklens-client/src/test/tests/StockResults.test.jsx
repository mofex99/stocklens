import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import StockResults from '../../components/StockResults'

const mockStock = {
  ticker: 'AAPL',
  companyName: 'Apple Inc.',
  industry: 'Technology',
  growthRate: 25,
  peRatio: 20,
  pegRatio: 0.8
}

describe('StockResults Component', () => {

  it('displays the company name and ticker', () => {
    render(
      <StockResults stock={mockStock} onFavorite={vi.fn()} />
    )

    expect(screen.getByText('Apple Inc.')).toBeInTheDocument()
    expect(screen.getByText('AAPL')).toBeInTheDocument()
  })

  it('displays the financial metrics', () => {
    render(
      <StockResults stock={mockStock} onFavorite={vi.fn()} />
    )

    expect(screen.getByText('25.00%')).toBeInTheDocument()
    expect(screen.getByText('20.00')).toBeInTheDocument()
    expect(screen.getByText('0.80')).toBeInTheDocument()
  })

  it('displays an error for an invalid stock', () => {
    render(
      <StockResults
        stock={null}
        error="Stock not found"
        onFavorite={vi.fn()}
      />
    )

    expect(screen.getByRole('alert'))
      .toHaveTextContent(/stock not found/i)
  })

  it('displays a loading message', () => {
    render(
      <StockResults
        stock={null}
        loading={true}
        onFavorite={vi.fn()}
      />
    )

    expect(screen.getByRole('status'))
      .toHaveTextContent(/loading/i)
  })

  it('calls the favorite function when clicked', async () => {
    const user = userEvent.setup()
    const onFavorite = vi.fn()

    render(
      <StockResults
        stock={mockStock}
        onFavorite={onFavorite}
      />
    )

    await user.click(
      screen.getByRole('button', { name: /add to favorites/i })
    )

    expect(onFavorite).toHaveBeenCalledWith(mockStock)
  })

})