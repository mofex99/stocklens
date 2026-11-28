import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import StockSearch from '../../components/StockSearch'

describe('StockSearch Component', () => {

  it('displays the ticker input and search button', () => {
    render(<StockSearch onSearch={vi.fn()} loading={false} />)

    expect(screen.getByLabelText(/stock ticker/i))
      .toBeInTheDocument()

    expect(screen.getByRole('button', { name: /search/i }))
      .toBeInTheDocument()
  })

  it('allows users to enter a ticker', async () => {
    const user = userEvent.setup()

    render(<StockSearch onSearch={vi.fn()} loading={false} />)

    await user.type(screen.getByLabelText(/stock ticker/i), 'AAPL')

    expect(screen.getByLabelText(/stock ticker/i))
      .toHaveValue('AAPL')
  })

  it('submits the ticker in uppercase', async () => {
    const user = userEvent.setup()
    const onSearch = vi.fn()

    render(<StockSearch onSearch={onSearch} loading={false} />)

    await user.type(screen.getByLabelText(/stock ticker/i), 'aapl')

    await user.click(screen.getByRole('button', { name: /search/i }))

    expect(onSearch).toHaveBeenCalledWith('AAPL')
  })

  it('disables search when the input is empty', () => {
    render(<StockSearch onSearch={vi.fn()} loading={false} />)

    expect(screen.getByRole('button', { name: /search/i }))
      .toBeDisabled()
  })

  it('shows searching while loading', () => {
    render(<StockSearch onSearch={vi.fn()} loading={true} />)

    expect(screen.getByRole('button', { name: /searching/i }))
      .toBeDisabled()
  })

})