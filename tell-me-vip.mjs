import { readdir, readFile, writeFile } from 'fs/promises'
import { join, extname, basename } from 'path'

const dir = process.argv[2]

async function main() {
  async function ensureEmptyVip() {
    await writeFile('vip.txt', '')
  }

  if (!dir) {
    await ensureEmptyVip()
    return
  }

  let files
  try {
    files = await readdir(dir)
  } catch (err) {
    await ensureEmptyVip()
    return
  }

  const guests = []

  for (const fileName of files) {
    if (extname(fileName).toLowerCase() !== '.json') continue

    const fullPath = join(dir, fileName)
    let content
    try {
      content = await readFile(fullPath, 'utf8')
    } catch (e) {
      continue
    }

    let obj
    try {
      obj = JSON.parse(content)
    } catch (e) {
      continue
    }

    if (typeof obj.answer !== 'string' || obj.answer.toLowerCase() !== 'yes') {
      continue
    }

    let firstname = (typeof obj.firstname === 'string') ? obj.firstname : ''
    let lastname = (typeof obj.lastname === 'string') ? obj.lastname : ''

    if (!firstname && !lastname) {
      const base = basename(fileName, '.json')
      const parts = base.split('_')
      if (parts.length >= 2) {
        lastname = parts[parts.length - 1]
        firstname = parts.slice(0, parts.length - 1).join('_')
      } else {
        firstname = parts[0] ?? ''
        lastname = ''
      }
    }

    guests.push({ firstname, lastname })
  }

  guests.sort((a, b) => {
    const lastCmp = a.lastname.localeCompare(b.lastname, 'en', { sensitivity: 'base' })
    if (lastCmp !== 0) return lastCmp
    return a.firstname.localeCompare(b.firstname, 'en', { sensitivity: 'base' })
  })

  const output = guests.length
    ? guests.map((g, i) => `${i + 1}. ${g.lastname} ${g.firstname}`).join('\n')
    : ''

  await writeFile('vip.txt', output)
}

await main()