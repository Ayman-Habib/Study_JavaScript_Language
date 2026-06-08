function map(arr, callbackFn) {
  const result = []
  for (let i = 0; i < arr.length; i++) {
    result.push(callbackFn(arr[i], i, arr))
  }
  return result
}

function flatMap(arr, callbackFn) {
  const result = []

  for (let i = 0; i < arr.length; i++) {
    const mapped = callbackFn(arr[i], i, arr)

    if (Array.isArray(mapped)) {
      for (let j = 0; j < mapped.length; j++) {
        result.push(mapped[j]) }
    } else {
      result.push(mapped) }

  }

  return result
}