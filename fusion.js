function getType(val) {
  if (val === null) return 'null'
  if (Array.isArray(val)) return 'array'
  return typeof val
}

function cloneValue(val) {
  const t = getType(val)
  if (t === 'array') return val.map(cloneValue)
  if (t === 'object') {
    const out = {}
    for (const k of Object.keys(val)) out[k] = cloneValue(val[k])
    return out
  }
  return val
}

function mergeTwo(a, b) {
  if (typeof a === 'undefined') return cloneValue(b)
  if (typeof b === 'undefined') return cloneValue(a)

  const ta = getType(a)
  const tb = getType(b)

  if (ta === tb) {
    if (ta === 'array') {
      return cloneValue(a).concat(cloneValue(b))
    }
    if (ta === 'string') {
      return String(a) + ' ' + String(b)
    }
    if (ta === 'number') {
      return a + b
    }
    if (ta === 'object') {
      const out = {}
      const keys = new Set([...Object.keys(a), ...Object.keys(b)])
      for (const k of keys) {
        const va = Object.prototype.hasOwnProperty.call(a, k) ? a[k] : undefined
        const vb = Object.prototype.hasOwnProperty.call(b, k) ? b[k] : undefined
        out[k] = mergeTwo(va, vb)
      }
      return out
    }
    return cloneValue(b)
  }
  return cloneValue(b)
}

function fusion(...objects) {
  return objects.reduce((acc, obj) => {
    if (getType(obj) !== 'object') return acc
    const out = { ...acc }
    for (const key of Object.keys(obj)) {
      const prev = Object.prototype.hasOwnProperty.call(acc, key) ? acc[key] : undefined
      const next = obj[key]
      out[key] = mergeTwo(prev, next)
    }
    return out
  }, {})
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { fusion, mergeTwo, cloneValue }
}