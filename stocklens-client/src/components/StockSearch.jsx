import { useState } from 'react'

function StockSearch({ onSearch, loading }) {
  const [ticker, setTicker] = useState('')

  function handleSubmit(e) {
    e.preventDefault()

    const symbol = ticker.trim().toUpperCase()

    if (!symbol) return

    onSearch(symbol)
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="ticker">Stock ticker</label>

      <input
        id="ticker"
        name="ticker"
        type="text"
        placeholder="Enter ticker (e.g. AAPL)"
        value={ticker}
        onChange={(e) => setTicker(e.target.value)}
      />

      <button type="submit" disabled={loading || !ticker.trim()}>
        {loading ? 'Searching...' : 'Search'}
      </button>
    </form>
  )
}

export default StockSearch