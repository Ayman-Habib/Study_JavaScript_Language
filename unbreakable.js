function split(str, separator) {
  const s = String(str)

  if (separator === undefined) return [s]

  const sep = String(separator)

  if (sep === "") {
    if (s === "") return []
    const chars = []
    for (let i = 0; i < s.length; i++) chars.push(s.charAt(i))
    return chars
  }

  const out = []
  const seplen = sep.length
  let start = 0
  let i = 0

  while (i <= s.length - seplen) {
    let matched = true
    for (let j = 0; j < seplen; j++) {
      if (s.charAt(i + j) !== sep.charAt(j)) { matched = false; break }
    }
    if (matched) {
      out.push(s.slice(start, i))
      i += seplen
      start = i
    } else {
      i++
    }
  }

  out.push(s.slice(start))
  return out
}

function join(arr, separator) {
  if (!Array.isArray(arr)) throw new TypeError("First argument must be an array")
  const sep = separator === undefined ? "," : String(separator)
  if (arr.length === 0) return ""

  let res = ""
  for (let i = 0; i < arr.length; i++) {
    const part = arr[i] == null ? "" : String(arr[i])
    res += part
    if (i < arr.length - 1) res += sep
  }
  return res
}
