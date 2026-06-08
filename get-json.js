async function getJSON(path, params) {
  let url = path
  if (params && Object.keys(params).length > 0) {
    const qs = new URLSearchParams(params).toString()
    url += (path.includes('?') ? '&' : '?') + qs
  }

  const response = await fetch(url)

  if (!response.ok) {
    throw new Error(response.statusText)
  }

  const parsed = await response.json()

  if (parsed && Object.prototype.hasOwnProperty.call(parsed, 'error') && parsed.error != null) {
    throw new Error(parsed.error)
  }

  return parsed && parsed.data
}