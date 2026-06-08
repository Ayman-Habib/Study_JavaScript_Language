/**
 * @param {Function} fn
 * @param {number} wait
 * @returns {Function}
 */
function debounce(fn, wait) {
  let timer = null
  let lastArgs = null
  let lastThis = null
  let lastResult

  function invoke() {
    lastResult = fn.apply(lastThis, lastArgs)
    lastArgs = lastThis = null
  }

  function debounced(...args) {
    lastArgs = args
    lastThis = this

    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      timer = null
      invoke()
    }, wait)

    return lastResult
  }

  debounced.cancel = function () {
    if (timer) {
      clearTimeout(timer)
      timer = null
    }
    lastArgs = lastThis = null
  }

  debounced.flush = function () {
    if (timer) {
      clearTimeout(timer)
      timer = null
      if (lastArgs) invoke()
    }
  }

  return debounced
}

/**
 * @param {Function} fn
 * @param {number} wait
 * @param {{leading?: boolean, trailing?: boolean}} options
 * @returns {Function} 
 */
function opDebounce(fn, wait, { leading = false, trailing = true } = {}) {
  let timer = null
  let lastArgs = null
  let lastThis = null
  let lastResult
  let lastCallTime = 0

  function invoke() {
    lastCallTime = Date.now()
    lastResult = fn.apply(lastThis, lastArgs)
    lastArgs = lastThis = null
    return lastResult
  }

  function startTimer() {
    timer = setTimeout(timerExpired, wait)
  }

  function timerExpired() {
    timer = null
    if (trailing && lastArgs) {
      invoke()
    } else {
      lastArgs = lastThis = null
    }
  }

  function debounced(...args) {
    const now = Date.now()
    const isInvokingLeading = !timer && leading

    lastArgs = args
    lastThis = this

    if (timer) {
      clearTimeout(timer);
      startTimer();
    } else {
      startTimer();
    }

    if (isInvokingLeading) {
         invoke()
    }

    return lastResult
  }

  debounced.cancel = function () {
    if (timer) {
      clearTimeout(timer)
      timer = null
    }
    lastArgs = lastThis = null
  };

  debounced.flush = function () {
    if (timer) {
      clearTimeout(timer)
      timer = null
      if (lastArgs && trailing) {
        invoke()
      } else {
        lastArgs = lastThis = null
      }
    }
  }

  return debounced
}
