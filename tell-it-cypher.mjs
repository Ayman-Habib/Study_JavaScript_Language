import { readFile, writeFile } from 'fs/promises'

const [, , inputPath, action, outName] = process.argv

function usageAndExit() {
  console.error('Usage: node tell-it-cypher.mjs <file> <encode|decode> [outputFilename]')
  process.exit(1)
}

if (!inputPath || !action) usageAndExit()

if (action !== 'encode' && action !== 'decode') usageAndExit()

const defaultOut = action === 'encode' ? 'cypher.txt' : 'clear.txt'
const outputPath = outName ? outName : defaultOut

try {
  if (action === 'encode') {
    const data = await readFile(inputPath)
    const b64 = data.toString('base64')
    await writeFile(outputPath, b64, 'utf8')
  } else {
    const b64 = await readFile(inputPath, 'utf8')
    const buf = Buffer.from(b64, 'base64')
    await writeFile(outputPath, buf)
  }
} catch (err) {
  console.error('Error:', err.message)
  process.exit(1)
}
