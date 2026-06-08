function cutFirst(str) {
  return str.slice(2)
}

function cutLast(str) {
  return str.slice(0, -2)
}

function cutFirstLast(str) {
  return str.slice(2, -2)
}

function keepFirst(str) {
  return str.slice(0, 2)
}

function keepLast(str) {
  return str.slice(-2)
}

function keepFirstLast(str) {
  const len = str.length
  if (len <= 2) return str         
  const first2 = str.slice(0, 2)
  const lastStart = len - 2       

  if (lastStart > 1) {
    
    return first2 + str.slice(-2)
  } else if (lastStart === 1) {
    
    return first2 + str.charAt(len - 1)
  } else {
    return first2
  }
}
