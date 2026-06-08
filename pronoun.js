function pronoun(str) {
  var pronouns = new Set(['i', 'you', 'he', 'she', 'it', 'they', 'we'])

  var tokens = str.split(/\s+/)
  var result = {}

  function clean(word) {
    if (!word) return ''
    return word.toLowerCase().replace(/^[^a-z0-9]+|[^a-z0-9]+$/gi, '')
  }

  for (var i = 0; i < tokens.length; i++) {
    var w = clean(tokens[i])
    if (!w) continue

    if (pronouns.has(w)) {
      if (!result[w]) result[w] = { word: [], count: 0 }

      result[w].count++

      var nextRaw = tokens[i + 1]
      if (!nextRaw) continue
      var next = clean(nextRaw)
      if (!next) continue

      if (pronouns.has(next)) {
        continue
      }

      result[w].word.push(next)
    }
  }

  return result
}