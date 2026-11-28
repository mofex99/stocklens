import { useEffect, useState } from 'react'
import StockSearch from './components/StockSearch'
import StockResults from './components/StockResults'
import Favorites from './components/Favorites'
import {
  addFavorite,
  getFavorites,
  getStock,
  removeFavorite,
} from './Services/StockService'

function App() {
  const [stock, setStock] = useState(null)
  const [favorites, setFavorites] = useState([])
  const [industries, setIndustries] = useState([])
  const [industry, setIndustry] = useState('All')
  const [favoritesLoading, setFavoritesLoading] = useState(true)
  const [favoritesError, setFavoritesError] = useState('')
  const [favoritesRevision, setFavoritesRevision] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [activePage, setActivePage] = useState('home')

  useEffect(() => {
    const controller = new AbortController()
    let active = true

    getFavorites(industry, { signal: controller.signal })
      .then((data) => {
        if (!active) return

        setFavorites(data)
        if (industry === 'All') {
          setIndustries([...new Set(data.map((item) => item.industry))])
        }
      })
      .catch((err) => {
        if (!active || err.name === 'AbortError') return
        setFavoritesError(err.message || 'Unable to retrieve favorites')
      })
      .finally(() => {
        if (active) setFavoritesLoading(false)
      })

    return () => {
      active = false
      controller.abort()
    }
  }, [industry, favoritesRevision])

  async function handleSearch(ticker) {
    setLoading(true)
    setError('')
    setStock(null)

    try {
      setStock(await getStock(ticker))
    } catch (err) {
      setError(err.message || 'Unable to retrieve stock')
    } finally {
      setLoading(false)
    }
  }

  async function handleFavorite(selectedStock) {
    try {
      await addFavorite(selectedStock)
      setFavoritesLoading(true)
      setFavoritesError('')
      setFavoritesRevision((revision) => revision + 1)
    } catch (err) {
      setFavoritesError(err.message || 'Unable to save favorite')
    }
  }

  async function handleRemove(ticker) {
    try {
      await removeFavorite(ticker)
      setFavoritesLoading(true)
      setFavoritesError('')
      setFavoritesRevision((revision) => revision + 1)
    } catch (err) {
      setFavoritesError(err.message || 'Unable to remove favorite')
    }
  }

  function handleIndustryChange(selectedIndustry) {
    setFavoritesLoading(true)
    setFavoritesError('')
    setIndustry(selectedIndustry)
  }

  return (
    <main className="app">
      <header className="app-header">
        <div className="brand-mark" aria-hidden="true">SL</div>
        <div>
          <p className="eyebrow">Stock research</p>
          <h1>StockLens</h1>
          <p className="subtitle">
            Research stocks using growth and valuation metrics.
          </p>
        </div>
      </header>

      <nav className="page-tabs" aria-label="Main navigation">
        <button
          type="button"
          className="page-tab"
          aria-current={activePage === 'home' ? 'page' : undefined}
          onClick={() => setActivePage('home')}
        >
          Home
        </button>
        <button
          type="button"
          className="page-tab"
          aria-current={activePage === 'favorites' ? 'page' : undefined}
          onClick={() => setActivePage('favorites')}
        >
          Favorites
        </button>
      </nav>

      <div className="page-panel" hidden={activePage !== 'home'}>
        <section className="search-panel" aria-label="Stock search">
          <div className="section-heading">
            <p className="eyebrow">Home</p>
            <h2>Find a stock</h2>
            <p>Enter a ticker to review its growth and valuation.</p>
          </div>
          <StockSearch onSearch={handleSearch} loading={loading} />
        </section>

        <StockResults
          stock={stock}
          error={error}
          loading={loading}
          onFavorite={handleFavorite}
        />
      </div>

      <div className="page-panel" hidden={activePage !== 'favorites'}>
        <Favorites
          stocks={favorites}
          industries={industries}
          industry={industry}
          loading={favoritesLoading}
          error={favoritesError}
          onIndustryChange={handleIndustryChange}
          onRemove={handleRemove}
        />
      </div>
    </main>
  )
}

export default App