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
    <main>
      <h1>StockLens</h1>
      <p>Research stocks using financial growth and valuation metrics.</p>

      <StockSearch
        onSearch={handleSearch}
        loading={loading}
      />

      <StockResults
        stock={stock}
        error={error}
        loading={loading}
        onFavorite={handleFavorite}
      />

      <Favorites
        stocks={favorites}
        industries={industries}
        industry={industry}
        loading={favoritesLoading}
        error={favoritesError}
        onIndustryChange={handleIndustryChange}
        onRemove={handleRemove}
      />
    </main>
  )
}

export default App