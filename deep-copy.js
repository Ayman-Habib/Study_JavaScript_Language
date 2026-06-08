function deepCopy(obj) {
  if (obj === null || typeof obj !== 'object') {
    return obj
  }

  if (obj instanceof RegExp) {
    return new RegExp(obj.source, obj.flags)
  }

  if (obj instanceof Date) {
    return new Date(obj.getTime())
  }

  if (typeof obj === 'function') {
    return obj
  }

  if (Array.isArray(obj)) {
    var copyArr = []
    for (var i = 0; i < obj.length; i++) {
      copyArr[i] = deepCopy(obj[i])
    }
    return copyArr
  }

  var copyObj = {}
  for (var key in obj) {
    if (obj.hasOwnProperty(key)) {
      copyObj[key] = deepCopy(obj[key])
    }
  }
  return copyObj
}