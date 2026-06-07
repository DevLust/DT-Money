const fs = require('node:fs')
const path = require('node:path')

const target = path.join(
  __dirname,
  '..',
  'node_modules',
  'buffer-equal-constant-time',
  'index.js',
)

if (!fs.existsSync(target)) {
  process.exit(0)
}

const original = "var SlowBuffer = require('buffer').SlowBuffer;"
const patched =
  "var SlowBuffer = require('buffer').SlowBuffer || require('buffer').Buffer;"

let content = fs.readFileSync(target, 'utf8')

if (!content.includes(patched)) {
  content = content.replace(original, patched)
  fs.writeFileSync(target, content)
}
