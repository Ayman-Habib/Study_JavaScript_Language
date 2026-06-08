function throttle(fn, wait) {
  let lastCallTime = 0

  function invoke(now, ctx, args) {
    lastCallTime = now
    return fn.apply(ctx, args)
  }

  function wrapped(...args) {
    const now = Date.now()
    if (now - lastCallTime >= wait) {
      return invoke(now, this, args)
    }
  }

  wrapped.cancel = () => {
    lastCallTime = 0
  }

  wrapped.flush = () => {
  }

  return wrapped
}

function opThrottle(func, wait, options) {
  let leading, trailing
  if (options === undefined) {
    leading = false
    trailing = false
  } else {
    leading = !!options.leading
    trailing = !!options.trailing
  }

  let timerId = null
  let lastArgs = null
  let lastThis = null
  let lastInvokeTime = 0
  let pending = false

  const now = () => Date.now()

  function invoke(time) {
    lastInvokeTime = time
    const args = lastArgs
    const ctx = lastThis
    lastArgs = lastThis = null
    pending = false
    return func.apply(ctx, args)
  }

  function startTimer(ms) {
    if (timerId !== null) clearTimeout(timerId)
    timerId = setTimeout(timerExpired, ms)
  }

  function timerExpired() {
    timerId = null
    const time = now()
    if (!pending) return

    const timeSinceLastInvoke = time - lastInvokeTime
    if (lastInvokeTime === 0 || timeSinceLastInvoke >= wait) {
      if (trailing && pending) {
        invoke(time)
      } else {
        lastArgs = lastThis = null
        pending = false
      }
    } else {
      startTimer(wait - timeSinceLastInvoke)
    }
  }

  const throttled = function(...args) {
    const time = now()
    lastArgs = args
    lastThis = this

    if (lastInvokeTime === 0) {
      if (leading) {
        invoke(time)
        if (trailing) startTimer(wait)
        return
      } else {
        if (trailing) {
          pending = true
          if (timerId === null) startTimer(wait)
        }
        return
      }
    }

    const timeSinceLastInvoke = time - lastInvokeTime

    if (timeSinceLastInvoke >= wait) {
      if (leading) {
        invoke(time)
        if (trailing) startTimer(wait)
      } else {
        if (trailing) {
          pending = true
          if (timerId === null) startTimer(wait)
        }
      }
      return
    } else {
      if (trailing) {
        pending = true
        if (timerId === null) startTimer(wait - timeSinceLastInvoke)
      }
      return
    }
  }

  throttled.cancel = function() {
    if (timerId !== null) {
      clearTimeout(timerId)
      timerId = null
    }
    lastArgs = lastThis = null
    pending = false
    lastInvokeTime = 0
  }

  throttled.flush = function() {
    if (timerId !== null) {
      clearTimeout(timerId)
      timerId = null
    }
    if (pending && trailing && lastArgs) {
      return invoke(now())
    }
  }

  return throttled
}

if (typeof globalThis !== 'undefined') {
  globalThis.throttle = throttle
  globalThis.opThrottle = opThrottle
}

export { throttle, opThrottle }