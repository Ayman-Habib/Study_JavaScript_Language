import http from 'http'
import fs from 'fs/promises'
import path from 'path'

const PORT = 5000
const GUESTS_DIR = path.join(process.cwd(), 'guests')

function sendJson(res, statusCode, obj) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json' })
  res.end(JSON.stringify(obj))
}

const server = http.createServer(async (req, res) => {
  try {
    if (req.method !== 'POST') {
      sendJson(res, 500, { error: 'server failed' })
      return
    }

    const rawPath = req.url || '/'
    const pathname = rawPath.split('?')[0].replace(/^\/+/, '')
    if (!pathname) {
      sendJson(res, 500, { error: 'server failed' })
      return
    }

    const decoded = decodeURIComponent(pathname)
    const guestBase = path.basename(decoded)
    if (!/^[A-Za-z0-9_\-]+$/.test(guestBase)) {
      sendJson(res, 500, { error: 'server failed' })
      return
    }

    const filePath = path.join(GUESTS_DIR, guestBase + '.json')
    const resolved = path.resolve(filePath)
    const guestsResolved = path.resolve(GUESTS_DIR)
    if (!resolved.startsWith(guestsResolved + path.sep)) {
      sendJson(res, 500, { error: 'server failed' })
      return
    }

    let bodyData = ''
    for await (const chunk of req) {
      bodyData += chunk
    }

    await fs.mkdir(guestsResolved, { recursive: true })
    await fs.writeFile(resolved, bodyData) 

    let response
    try {
      response = JSON.parse(bodyData)
    } catch {
      response = bodyData
    }

    sendJson(res, 201, response)
  } catch {
    sendJson(res, 500, { error: 'server failed' })
  }
})

server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`)
})