function filterValues(obj, callback) {
  return Object.fromEntries(
    Object.entries(obj).filter(([key, value]) => callback(value, key, obj))
  )
}

function mapValues(obj, callback) {
  return Object.fromEntries(
    Object.entries(obj).map(([key, value]) => [key, callback(value, key, obj)])
  )
}

function reduceValues(obj, callback, initialValue) {
  const values = Object.values(obj)
  if (initialValue !== undefined) {
    return values.reduce((acc, v, i) => callback(acc, v, i, obj), initialValue)
  }
  return values.reduce((acc, v, i) => callback(acc, v, i, obj))
}