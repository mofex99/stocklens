import IndustryFilter from './IndustryFilter'
import { formatMetric } from '../utils/formatMetrics'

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
    <section className="favorites-section" aria-label="Favorite stocks">
      <div className="favorites-header">
        <h2>My Favorite Stocks</h2>
        <p>Your saved stocks, grouped by the industry filter.</p>
      </div>

      <IndustryFilter
        industry={industry}
        industries={industries}
        onChange={onIndustryChange}
      />

      {error && <p className="feedback favorites-error" role="alert">Error: {error}</p>}

      {loading ? (
        <p className="feedback" role="status">Loading favorites...</p>
      ) : filteredStocks.length === 0 ? (
        <p className="empty-state">No favorite stocks found.</p>
      ) : (
        <div className="favorites-list">
          {filteredStocks.map((stock) => (
            <article className="favorite-item" key={stock.ticker}>
              <div>
                <h3>{stock.ticker} - {stock.companyName}</h3>

                <p>
                  {stock.industry} |
                  Growth {formatMetric(stock.growthRate, '%')} |
                  P/E {formatMetric(stock.peRatio)} |
                  PEG {formatMetric(stock.pegRatio)}
                </p>
              </div>

              <button
                className="button-secondary"
                onClick={() => onRemove(stock.ticker)}
              >
                Remove Favorite
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default Favorites