function toKeyArray(keys) {
  return Array.isArray(keys) ? keys : [keys]
}

/**
 * @param {Object} obj
 * @param {string|string[]} keys
 * @returns {Object}
 */
function pick(obj, keys) {
  const keyArr = toKeyArray(keys)
  const result = {}

  for (const key of keyArr) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      result[key] = obj[key]
    }
  }
  return result
}

/**
 * @param {Object} obj 
 * @param {string|string[]} keys
 * @returns {Object} 
 */
function omit(obj, keys) {
  const keyArr = new Set(toKeyArray(keys))
  const result = {}

  for (const key of Object.keys(obj)) {
    if (!keyArr.has(key)) {
      result[key] = obj[key]
    }
  }
  return result
}