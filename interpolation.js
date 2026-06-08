function interpolation({ step, start, end, callback, duration }) {
  if (typeof step !== 'number' || step <= 0 || !Number.isFinite(step)) {
    throw new TypeError('step must be a positive number')
  }
  if (typeof duration !== 'number' || duration < 0 || !Number.isFinite(duration)) {
    throw new TypeError('duration must be a non-negative number')
  }
  if (typeof callback !== 'function') {
    throw new TypeError('callback must be a function')
  }

  const totalSteps = Math.floor(step)
  const interval = duration / totalSteps
  const delta = end - start
  const timers = []

  const round2 = (v) => {
    const r = Math.round((v + 1e-12) * 100) / 100
    return r === 0 ? 0 : r
  }

  for (let i = 1; i <= totalSteps; i++) {
    const scheduledTime = i * interval

    const position = start + ((i - 1) / totalSteps) * delta
    const elapsed = scheduledTime

    const id = setTimeout(() => {
      const x = round2(position)
      const y = round2(elapsed)
      callback([x, y])
    }, scheduledTime)

    timers.push(id)
  }

  return {
    cancel() {
      for (const t of timers) clearTimeout(t)
      timers.length = 0
    }
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { interpolation }
}
export { interpolation }