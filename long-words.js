function longWords(arr) {
  return arr.every(el => typeof el === 'string' && el.length >= 5)
}

function oneLongWord(arr) {
  return arr.some(el => typeof el === 'string' && el.length >= 10)
}

function noLongWords(arr) {
  return arr.every(el => typeof el !== 'string' || el.length < 7)
}