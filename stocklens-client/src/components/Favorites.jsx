import IndustryFilter from './IndustryFilter'

function Favorites({
  stocks,
  industries: availableIndustries,
  industry,
  loading,
  error,
  onIndustryChange,
  onRemove,
}) {
  const industries = availableIndustries || [
    ...new Set(stocks.map((stock) => stock.industry))
  ]

  const filteredStocks =
    industry === 'All'
      ? stocks
      : stocks.filter((stock) => stock.industry === industry)

  return (
    <section aria-label="Favorite stocks">
      <h2>My Favorite Stocks</h2>

      <IndustryFilter
        industry={industry}
        industries={industries}
        onChange={onIndustryChange}
      />

      {error && <p role="alert">Error: {error}</p>}

      {loading ? (
        <p role="status">Loading favorites...</p>
      ) : filteredStocks.length === 0 ? (
        <p>No favorite stocks found.</p>
      ) : (
        filteredStocks.map((stock) => (
          <article key={stock.ticker}>
            <h3>{stock.ticker} - {stock.companyName}</h3>

            <p>Industry: {stock.industry}</p>
            <p>Growth: {stock.growthRate}%</p>
            <p>P/E: {stock.peRatio}</p>
            <p>PEG: {stock.pegRatio}</p>

            <button onClick={() => onRemove(stock.ticker)}>
              Remove Favorite
            </button>
          </article>
        ))
      )}
    </section>
  )
}

export default Favorites