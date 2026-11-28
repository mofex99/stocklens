async function requestJson(url, options) {
  const response = await fetch(url, options)
  const body = await response.text()
  let data = null

  if (body) {
    try {
      data = JSON.parse(body)
    } catch {
      if (response.ok) {
        throw new Error('Invalid response from server')
      }
    }
  }

  if (!response.ok) {
    throw new Error(data?.error || `Request failed (${response.status})`)
  }

  return data
}

export async function getStock(ticker, { signal } = {}) {
  return requestJson(`/api/stocks/${encodeURIComponent(ticker)}`, { signal })
}

export async function getFavorites(industry, { signal } = {}) {
  const query = new URLSearchParams()
  if (industry && industry !== 'All') {
    query.set('industry', industry)
  }

  const suffix = query.size ? `?${query.toString()}` : ''
  const data = await requestJson(`/api/favorites${suffix}`, { signal })
  const favorites = Array.isArray(data) ? data : data?.favorites

  if (!Array.isArray(favorites)) {
    throw new Error('Invalid favorites response')
  }

  return favorites
}

export async function addFavorite(stock) {
  await requestJson('/api/favorites', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(stock),
  })
}

export async function removeFavorite(ticker) {
  await requestJson(`/api/favorites/${encodeURIComponent(ticker)}`, {
    method: 'DELETE',
  })
}