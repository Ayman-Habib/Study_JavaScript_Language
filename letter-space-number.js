function letterSpaceNumber(str) {
  const regex = /[A-Za-z] [0-9](?![0-9A-Za-z])/g
  return str.match(regex) || []
}