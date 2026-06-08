function replica(target) {
  var sources = Array.prototype.slice.call(arguments, 1)
  function cloneValue(val) {
    if (val === null || typeof val !== 'object') {
      return val
    }

    if (val instanceof RegExp) {
      return new RegExp(val.source, val.flags)
    }

    if (val instanceof Date) {
      return new Date(val.getTime())
    }

    if (Array.isArray(val)) {
      var out = []
      for (var i = 0; i < val.length; i++) {
        out[i] = cloneValue(val[i])
      }
      return out
    }

    var outObj = {}
    replica(outObj, val)
    return outObj
  }

  sources.forEach(function(source) {
    if (source == null) return

    Object.keys(source).forEach(function(key) {
      var value = source[key]
      if (typeof value === 'function') {
        target[key] = value
        return
      }

      if (value instanceof RegExp) {
        target[key] = new RegExp(value.source, value.flags)
        return
      }

      if (value instanceof Date) {
        target[key] = new Date(value.getTime())
        return
      }

      if (Array.isArray(value)) {
        if (!Array.isArray(target[key])) target[key] = []
        for (var i = 0; i < value.length; i++) {
          var v = value[i]
          if (v === null || typeof v !== 'object') {
            target[key][i] = v
          } else if (v instanceof RegExp) {
            target[key][i] = new RegExp(v.source, v.flags)
          } else if (v instanceof Date) {
            target[key][i] = new Date(v.getTime())
          } else if (Array.isArray(v)) {
            target[key][i] = cloneValue(v)
          } else {
            if (!target[key][i] || typeof target[key][i] !== 'object' || Array.isArray(target[key][i])) {
              target[key][i] = {}
            }
            replica(target[key][i], v)
          }
        }
        return
      }

      if (value && typeof value === 'object') {
        if (!target[key] || typeof target[key] !== 'object' || Array.isArray(target[key])) {
          target[key] = {}
        }
        replica(target[key], value)
        return
      }

      target[key] = value
    })
  })

  return target
}