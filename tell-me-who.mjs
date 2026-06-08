import { readdir } from 'fs/promises'
import path from 'path'

const dirPath = process.argv[2]

if (!dirPath) {
  console.error('Please provide a directory path as an argument.')
  process.exit(1)
}

async function listGuests(directory) {
  try {
    const files = await readdir(directory)
    const guests = files.map(file => {
      const baseName = file.split('.').slice(0, -1).join('.')
      const [first, last] = baseName.split('_')
      return `${last} ${first}`
    })

    guests.sort((a, b) => a.localeCompare(b))

    guests.forEach((guest, index) => {
      console.log(`${index + 1}. ${guest}`)
    });
  } catch (err) {
    console.error('Error reading directory:', err.message)
  }
}

listGuests(dirPath)