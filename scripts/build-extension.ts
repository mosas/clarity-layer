#!/usr/bin/env tsx
import { execSync } from 'node:child_process'

execSync('pnpm --filter @clarity/extension build', { stdio: 'inherit' })
console.log('Extension built into packages/extension/dist')
