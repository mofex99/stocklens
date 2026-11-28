import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../../App.jsx'

const favoriteStocks = [
  {
    ticker: 'AAPL',
    companyName: 'Apple Inc.',
    industry: 'Technology',
    growthRate: 25,
    peRatio: 20,
    pegRatio: 0.8,
  },
  {
    ticker: 'JNJ',
    companyName: 'Johnson & Johnson',
    industry: 'Healthcare',
    growthRate: 12,
    peRatio: 18,
    pegRatio: 1.5,
  },
]

function jsonResponse(data, status = 200) {
  return {
    ok: status >= 200 && status < 300,
    status,
    text: async () => JSON.stringify(data),
  }
}

describe('App', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(jsonResponse([])))
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('shows Home by default and switches to the Favorites tab', async () => {
    const user = userEvent.setup()
    render(<App />)

    expect(screen.getByRole('heading', { name: 'StockLens' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Home' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByLabelText(/stock ticker/i)).toBeInTheDocument()
    expect(screen.queryByRole('region', { name: 'Favorite stocks' })).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Favorites' }))

    expect(screen.getByRole('button', { name: 'Favorites' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('region', { name: 'Favorite stocks' })).toBeInTheDocument()
  })

  it('loads favorites and requests filtered favorites when an industry is selected', async () => {
    fetch.mockImplementation(async (url) => {
      if (url === '/api/favorites') return jsonResponse(favoriteStocks)
      if (url === '/api/favorites?industry=Technology') {
        return jsonResponse([favoriteStocks[0]])
      }

      throw new Error(`Unexpected request: ${url}`)
    })

    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Favorites' }))

    const favorites = screen.getByRole('region', { name: 'Favorite stocks' })
    expect(await within(favorites).findByText(/AAPL/)).toBeInTheDocument()
    expect(within(favorites).getByText(/JNJ/)).toBeInTheDocument()

    await user.selectOptions(
      within(favorites).getByLabelText(/filter by industry/i),
      'Technology'
    )

    await waitFor(() => {
      expect(fetch).toHaveBeenCalledWith(
        '/api/favorites?industry=Technology',
        expect.objectContaining({ signal: expect.any(AbortSignal) })
      )
    })
    expect(within(favorites).getByText(/AAPL/)).toBeInTheDocument()
    expect(within(favorites).queryByText(/JNJ/)).not.toBeInTheDocument()
    expect(
      within(favorites).getByRole('option', { name: 'Healthcare' })
    ).toBeInTheDocument()
  })

  it('saves and removes favorites through the API', async () => {
    let savedStocks = []
    fetch.mockImplementation(async (url, options = {}) => {
      if (url === '/api/favorites' && !options.method) {
        return jsonResponse(savedStocks)
      }
      if (url === '/api/stocks/AAPL') {
        return jsonResponse(favoriteStocks[0])
      }
      if (url === '/api/favorites' && options.method === 'POST') {
        savedStocks = [...savedStocks, JSON.parse(options.body)]
        return jsonResponse(favoriteStocks[0], 201)
      }
      if (url === '/api/favorites/AAPL' && options.method === 'DELETE') {
        savedStocks = savedStocks.filter((item) => item.ticker !== 'AAPL')
        return jsonResponse({ message: 'Removed' })
      }

      throw new Error(`Unexpected request: ${url}`)
    })

    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByLabelText(/stock ticker/i), 'AAPL')
    await user.click(screen.getByRole('button', { name: 'Search' }))
    await user.click(await screen.findByRole('button', { name: 'Add to Favorites' }))
    await user.click(screen.getByRole('button', { name: 'Favorites' }))

    const favorites = screen.getByRole('region', { name: 'Favorite stocks' })
    expect(await within(favorites).findByText(/AAPL/)).toBeInTheDocument()
    expect(fetch).toHaveBeenCalledWith(
      '/api/favorites',
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify(favoriteStocks[0]),
      })
    )

    await user.click(within(favorites).getByRole('button', { name: 'Remove Favorite' }))
    await waitFor(() => {
      expect(fetch).toHaveBeenCalledWith(
        '/api/favorites/AAPL',
        expect.objectContaining({ method: 'DELETE' })
      )
    })
    expect(await within(favorites).findByText(/no favorite stocks found/i))
      .toBeInTheDocument()
  })
})
