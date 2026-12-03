import { formatMetric } from '../utils/formatMetrics'

function StockResults({ stock, error, loading, onFavorite }) {
  if (loading) {
    return <p className="feedback" role="status">Loading stock information...</p>
  }

  if (error) {
    return <p className="feedback" role="alert">Error: {error}</p>
  }

  if (!stock) {
    return null
  }

  return (
    <section className="stock-results" aria-label="Stock results">
      <div className="stock-heading">
        <div>
          <h2>{stock.companyName}</h2>
          <p className="stock-meta">
            <span>{stock.ticker}</span>
            <span aria-hidden="true"> | </span>
            <span>{stock.industry}</span>
          </p>
        </div>
      </div>

      <div className="metrics">
        <div className="metric">
          <p>Growth Rate</p>
          <strong>{formatMetric(stock.growthRate, '%')}</strong>
        </div>

        <div className="metric">
          <p>P/E Ratio</p>
          <strong>{formatMetric(stock.peRatio)}</strong>
        </div>

        <div className="metric">
          <p>PEG Ratio</p>
          <strong>{formatMetric(stock.pegRatio)}</strong>
        </div>
      </div>

      <p className={`valuation-note ${
  Number.isFinite(stock.pegRatio) && stock.pegRatio < 1
          ? 'positive'
          : ''
      }`}>
        {!Number.isFinite(stock.pegRatio)
          ? 'Insufficient data for valuation'
          : stock.pegRatio < 1
            ? 'Growth exceeds P/E ratio'
            : 'P/E ratio is greater than or equal to growth'}
      </p>

      <button className="primary-button" onClick={() => onFavorite(stock)}>
        Add to Favorites
      </button>
    </section>
  )
}

export default StockResults