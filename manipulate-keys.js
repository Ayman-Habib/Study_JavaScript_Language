function filterKeys(obj, callback) {
  return Object.fromEntries(
    Object.entries(obj).filter(([key, value]) => callback(key, value, obj))
  )
}

function mapKeys(obj, callback) {
  return Object.fromEntries(
    Object.entries(obj).map(([key, value]) => [callback(key, value, obj), value])
  )
}

function reduceKeys(obj, callback, initialValue) {
  const keys = Object.keys(obj)
  if (initialValue !== undefined) {
    return keys.reduce((acc, k, i) => callback(acc, k, i, obj), initialValue)
  }
  return keys.reduce((acc, k, i) => callback(acc, k, i, obj))
}