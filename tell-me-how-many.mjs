import { readdir } from 'fs/promises'

try {
  const dirPath = process.argv[2] || '.'
  const entries = await readdir(dirPath)
  console.log(entries.length)

} catch (err) {
  console.error('Error:', err.message)
  process.exit(1)
}