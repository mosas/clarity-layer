#!/usr/bin/env tsx
import { writeFileSync, mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { buildManifest } from '../packages/extension/src/manifest'

const outDir = resolve('packages/extension/dist')
mkdirSync(outDir, { recursive: true })
writeFileSync(
  resolve(outDir, 'manifest.json'),
  JSON.stringify(buildManifest(), null, 2),
)
console.log('Wrote', resolve(outDir, 'manifest.json'))
