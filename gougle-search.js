function queryServers(serverName, q) {
  const primary = `/${serverName}?q=${q}`
  const backup = `/${serverName}_backup?q=${q}`
  return Promise.race([getJSON(primary), getJSON(backup)])
}

async function gougleSearch(q) {
  const servers = ['web', 'image', 'video']
  const requests = servers.map((s) => queryServers(s, q))

  const allPromise = Promise.all(requests).then((results) => {
    const out = {}
    servers.forEach((s, i) => (out[s] = results[i]))
    return out
  })

  const timeoutPromise = new Promise((_, reject) =>
    setTimeout(() => reject(Error('timeout')), 80)
  )

  return Promise.race([allPromise, timeoutPromise])
}