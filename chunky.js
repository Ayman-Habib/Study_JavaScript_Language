function chunk(arr, size) {
  if (!Array.isArray(arr)) {
    throw new TypeError("first argument must be an array")
  }
  if (typeof size !== "number" || size <= 0) {
    throw new Error("size must be positive integer")
  }

  const result = []
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size))
  }
  return result
}
