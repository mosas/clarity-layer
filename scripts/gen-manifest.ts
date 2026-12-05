#!/usr/bin/env tsx
import { writeFileSync, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildManifest } from '../packages/extension/src/manifest'

/** Always resolve from this script's location, never from process.cwd(). */
const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = resolve(repoRoot, 'packages/extension/dist')
mkdirSync(outDir, { recursive: true })
const outFile = resolve(outDir, 'manifest.json')
writeFileSync(outFile, JSON.stringify(buildManifest(), null, 2))
console.log('Wrote', outFile)
