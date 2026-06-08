const input = process.argv[2]

if (!input) {
  console.log("Usage: node verydisco.mjs <text>")
  process.exit(1)
}

const words = input.split(" ")

const discoWords = words.map(word => {
  const half = Math.ceil(word.length / 2)
  const firstHalf = word.slice(0, half)
  const secondHalf = word.slice(half)
  return secondHalf + firstHalf
})

const result = discoWords.join(" ")

console.log(result)