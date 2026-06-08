import { writeFile } from 'fs/promises'
const input = process.argv[2]

if (!input) {
  console.log("Usage: node verydisco-forever.mjs <text>")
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

try {
  await writeFile("verydisco-forever.txt", result, "utf8")
  console.log("The disco magic has been written to verydisco-forever.txt!")
} catch (err) {
  console.error("Error writing file:", err)
}