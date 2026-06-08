function defaultCurry(obj1) {
  return function(obj2) {
    return Object.assign({}, obj1, obj2)
  }
}

function mapCurry(fn) {
  return function(obj) {
    var entries = Object.entries(obj)
    var mapped = entries.map(function(entry) {
      return fn(entry)
    })
    return Object.fromEntries(mapped)
  }
}

function reduceCurry(fn) {
  return function(obj, initial) {
    var entries = Object.entries(obj)
    return entries.reduce(function(acc, entry) {
      return fn(acc, entry)
    }, initial)
  }
}

function filterCurry(fn) {
  return function(obj) {
    var entries = Object.entries(obj)
    var filtered = entries.filter(function(entry) {
      return fn(entry)
    })
    return Object.fromEntries(filtered)
  }
}

function reduceScore(personnel, initialValue) {
  if (initialValue === undefined) initialValue = 0
  return reduceCurry(function(acc, entry) {
    var person = entry[1]
    if (person.isForceUser) {
      return acc + person.pilotingScore + person.shootingScore
    }
    return acc
  })(personnel, initialValue)
}

function filterForce(personnel) {
  return filterCurry(function(entry) {
    var person = entry[1]
    return person.isForceUser && person.shootingScore >= 80
  })(personnel)
}

function mapAverage(personnel) {
  return mapCurry(function(entry) {
    var k = entry[0]
    var person = entry[1]
    var avg = (person.pilotingScore + person.shootingScore) / 2
    return [k, Object.assign({}, person, { averageScore: avg })]
  })(personnel)
}