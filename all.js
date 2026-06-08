function all(obj) {
  return new Promise((resolve, reject) => {
    const keys = Object.keys(obj)
    const len = keys.length
    if (len === 0) return resolve({})

    const result = {}
    let remaining = len

    for (const key of keys) {
      Promise.resolve(obj[key]).then(
        (value) => {
          result[key] = value
          remaining--
          if (remaining === 0) resolve(result)
        },
        (err) => {
          reject(err)
        }
      )
    }
  })
}