function slice(input, start, end) {
  let result = Array.isArray(input) ? [] : ""

  const length = input.length

  if (start < 0) {
    start = Math.max(length + start, 0)
  } else {
    start = Math.min(start, length)
  }

  if (end === undefined) {
    end = length
  } else if (end < 0) {
    end = Math.max(length + end, 0)
  } else {
    end = Math.min(end, length)
  }

  for (let i = start; i < end; i++) {
    if (Array.isArray(input)) {
      result.push(input[i])
    } else {
      result += input[i]
    }
  }

  return result
}
