function getURL(dataSet) {
  const urlRegex = /https?:\/\/[^\s]+/g
  return dataSet.match(urlRegex) || []
}

function greedyQuery(dataSet) {
  return getURL(dataSet).filter(url => {
    const query = url.split('?')[1]
    if (!query) return false
    const params = query.split('&').filter(p => p.includes('='))
    return params.length >= 3
  })
}

function notSoGreedy(dataSet) {
  return getURL(dataSet).filter(url => {
    const query = url.split('?')[1]
    if (!query) return false
    const params = query.split('&').filter(p => p.includes('='))
    return params.length === 2 || params.length === 3
  })
}