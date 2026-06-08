function multiply(a, b) {
  const negative = (a < 0) !== (b < 0)
  const A = Math.abs(a)
  const B = Math.abs(b)

  let result = 0
  for (let i = 0; i < B; i++) {
    result += A
  }
  return negative ? -result : result
}

function divide(a, b) {
  if (b === 0) throw new Error("division with zero")
  const negative = (a < 0) !== (b < 0)
  let dividend = Math.abs(a)
  const divisor = Math.abs(b)

  let quotient = 0
  while (dividend >= divisor) {
    dividend -= divisor
    quotient++
  }
  return negative ? -quotient : quotient
}

function modulo(a, b) {
  if (b === 0) throw new Error("modulo by zero")
  const negative = a < 0               
  let remainder = Math.abs(a)
  const divisor = Math.abs(b)

  while (remainder >= divisor) {
    remainder -= divisor
  }
  return negative ? -remainder : remainder
}
