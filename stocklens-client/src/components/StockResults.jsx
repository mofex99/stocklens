function StockResults({ stock, error, loading, onFavorite }) {
  if (loading) {
    return <p role="status">Loading stock information...</p>
  }

  if (error) {
    return <p role="alert">Error: {error}</p>
  }

  if (!stock) {
    return null
  }

  return (
    <section aria-label="Stock results">
      <h2>{stock.companyName}</h2>

      <p>{stock.ticker}</p>
      <p>Industry: {stock.industry}</p>

      <div>
        <p>Growth Rate</p>
        <strong>{stock.growthRate}%</strong>
      </div>

      <div>
        <p>P/E Ratio</p>
        <strong>{stock.peRatio}</strong>
      </div>

      <div>
        <p>PEG Ratio</p>
        <strong>{stock.pegRatio}</strong>
      </div>

      <p>
        {stock.pegRatio < 1
          ? 'Growth exceeds P/E ratio'
          : 'P/E ratio is greater than or equal to growth'}
      </p>

      <button onClick={() => onFavorite(stock)}>
        Add to Favorites
      </button>
    </section>
  )
}

export default StockResults