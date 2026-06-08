function filterShortStateName(arr) {
  return arr.filter(str => str.length < 7)
}

function filterStartVowel(arr) {
  return arr.filter(str => /^[aeiou]/i.test(str))
}

function filter5Vowels(arr) {
  return arr.filter(str => {
    const count = (str.match(/[aeiou]/gi) || []).length
    return count >= 5
  })
}

function filter1DistinctVowel(arr) {
  return arr.filter(str => {
    const vowels = (str.toLowerCase().match(/[aeiou]/g) || [])
    const distinct = new Set(vowels)
    return distinct.size === 1
  })
}

function multiFilter(arr) {
  return arr.filter(obj => {
    const capitalCheck = obj.capital.length >= 8
    const nameCheck = !/^[aeiou]/i.test(obj.name)
    const tagCheck = /[aeiou]/i.test(obj.tag)
    const regionCheck = obj.region !== "South"
    return capitalCheck && nameCheck && tagCheck && regionCheck
  })
}