import { readFile } from 'fs/promises'

try {
  const fileName = process.argv[2]
  if (!fileName) {
    console.error('Please provide a file name as an argument.')
    process.exit(1)
  }

  const raw = await readFile(fileName, 'utf8')
  const text = raw.replace(/\r?\n$/, '')
  const parts = text.split(/(\s+)/)

  const decodedParts = parts.map(token => {
    if (/^\s+$/.test(token) || token === '') return token

    const len = token.length
    const cut = Math.floor(len / 2)
    return token.slice(cut) + token.slice(0, cut)
  })

  const result = decodedParts.join('')
  process.stdout.write(result)
} catch (err) {
  console.error('Error:', err.message)
  process.exit(1)
}