function retry(count, callback) {
  if (typeof callback !== 'function') throw new TypeError('callback must be a function');
  if (typeof count !== 'number' || count < 0) throw new TypeError('count must be non-negative')

  return async function (...args) {
    let attempts = 0
    while (true) {
      try {
        return await callback(...args)
      } catch (err) {
        if (attempts >= count) {
          throw err
        }
        attempts++
      }
    }
  }
}

function timeout(delay, callback) {
  if (typeof callback !== 'function') throw new TypeError('callback must be a function');
  if (typeof delay !== 'number' || delay < 0) throw new TypeError('delay must be non-negative')

  return async function (...args) {
    const task = callback(...args)

    const timer = new Promise((_, reject) => {
      setTimeout(() => reject(new Error('timeout')), delay)
    })

    return Promise.race([task, timer])
  }
}