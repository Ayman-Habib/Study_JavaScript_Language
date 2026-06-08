import http from 'http'
import fs from 'fs/promises'
import path from 'path'

const PORT = 5000
const GUESTS_DIR = path.join(process.cwd(), 'guests')

function sendJson(res, statusCode, obj) {
  const body = JSON.stringify(obj)
  res.writeHead(statusCode, { 'Content-Type': 'application/json' })
  res.end(body)
}

const server = http.createServer(async (req, res) => {
  try {
    if (req.method !== 'GET') {
      sendJson(res, 404, { error: 'guest not found' })
      return
    }

    const rawPath = req.url || '/'
    const pathname = rawPath.split('?')[0].replace(/^\/+/, '')

    if (!pathname) {
      sendJson(res, 404, { error: 'guest not found' })
      return
    }

    const decoded = decodeURIComponent(pathname)
    const guestBase = path.basename(decoded)

    if (!/^[A-Za-z0-9_\-]+$/.test(guestBase)) {
      sendJson(res, 404, { error: 'guest not found' })
      return
    }

    const filePath = path.join(GUESTS_DIR, guestBase + '.json')
    const resolved = path.resolve(filePath)
    const guestsResolved = path.resolve(GUESTS_DIR)
    if (!resolved.startsWith(guestsResolved + path.sep)) {
      sendJson(res, 404, { error: 'guest not found' })
      return
    }

    let fileContents
    try {
      fileContents = await fs.readFile(resolved, 'utf8')
    } catch (err) {
      if (err.code === 'ENOENT') {
        sendJson(res, 404, { error: 'guest not found' })
        return
      }
      sendJson(res, 500, { error: 'server failed' })
      return
    }

    let parsed
    try {
      parsed = JSON.parse(fileContents)
    } catch {
      sendJson(res, 500, { error: 'server failed' })
      return
    }

    sendJson(res, 200, parsed)
  } catch {
    sendJson(res, 500, { error: 'server failed' })
  }
})

server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`)
})