export function formatMetric(value, suffix = '') {
  if (!Number.isFinite(value)) {
    return 'N/A'
  }

  return `${value.toFixed(2)}${suffix}`
}