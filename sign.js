function sign(n) {
  if (n > 0) {
    return 1
  } else if (n < 0) {
    return -1
  } else {
    return 0
  }
}


function sameSign(n1, n2) {
  return sign(n1) === sign(n2);
}
