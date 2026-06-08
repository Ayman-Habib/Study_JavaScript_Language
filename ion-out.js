function ionOut(str) {
  const regex = /\b(\w*?t)ion\b/g
  const matches = []
  let match

  while ((match = regex.exec(str)) !== null) {
    matches.push(match[1])
  }

  return matches
}