#!/usr/bin/env tsx
import { createWriteStream, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import archiver from 'archiver'

const src = resolve('packages/extension/dist')
if (!existsSync(src)) {
  console.error('Run build:extension first.')
  process.exit(1)
}
const out = resolve('clarity-layer-extension.zip')
const archive = archiver('zip', { zlib: { level: 9 } })
const stream = createWriteStream(out)
archive.directory(src, false).pipe(stream)
archive.finalize().then(() => console.log('Wrote', out))
