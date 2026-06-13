import fs from 'fs'
import path from 'path'

const OUT = '.vercel/output'

fs.rmSync(OUT, { recursive: true, force: true })
fs.mkdirSync(`${OUT}/functions/index.func`, { recursive: true })
fs.mkdirSync(`${OUT}/static`, { recursive: true })

// Copy static client assets
function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true })
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name)
    const d = path.join(dest, entry.name)
    entry.isDirectory() ? copyDir(s, d) : fs.copyFileSync(s, d)
  }
}
copyDir('dist/client', `${OUT}/static`)

// Copy server bundle into function directory
copyDir('dist/server', `${OUT}/functions/index.func`)

// Vercel Node.js handler
fs.writeFileSync(
  `${OUT}/functions/index.func/index.js`,
  `
import server from './server.js'

export default async function handler(req, res) {
  const proto = req.headers['x-forwarded-proto'] || 'https'
  const host = req.headers['x-forwarded-host'] || req.headers.host || 'localhost'
  const url = new URL(req.url, proto + '://' + host)

  const headers = new Headers()
  for (const [k, v] of Object.entries(req.headers)) {
    if (v) headers.set(k, Array.isArray(v) ? v.join(', ') : v)
  }

  let body = undefined
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    body = await new Promise((resolve, reject) => {
      const chunks = []
      req.on('data', c => chunks.push(c))
      req.on('end', () => resolve(Buffer.concat(chunks)))
      req.on('error', reject)
    })
  }

  const request = new Request(url.href, { method: req.method, headers, body: body?.length ? body : undefined })
  const response = await server.fetch(request)

  res.statusCode = response.status
  for (const [k, v] of response.headers.entries()) res.setHeader(k, v)

  const buf = Buffer.from(await response.arrayBuffer())
  res.end(buf)
}
`,
)

// Function config
fs.writeFileSync(
  `${OUT}/functions/index.func/.vc-config.json`,
  JSON.stringify({ runtime: 'nodejs22.x', handler: 'index.js', launcherType: 'Nodejs' }),
)

// package.json for ESM
fs.writeFileSync(
  `${OUT}/functions/index.func/package.json`,
  JSON.stringify({ type: 'module' }),
)

// Vercel routing config
fs.writeFileSync(
  `${OUT}/config.json`,
  JSON.stringify({
    version: 3,
    routes: [
      {
        src: '^/assets/(.*)$',
        headers: { 'cache-control': 'public, max-age=31536000, immutable' },
        continue: true,
      },
      { handle: 'filesystem' },
      { src: '/(.*)', dest: '/index' },
    ],
  }),
)

console.log('✓ .vercel/output creato')
