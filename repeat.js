function repeat(str, num) {

  if (num < 0) {
    throw new Error("Repeat count must be non-negative")
  }

  let result = "";
  for (let i = 0; i < num; i++) {
    result += str
  }
  return result
}