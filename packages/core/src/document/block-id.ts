/**
 * Stable, content-derived block IDs.
 *
 * Block IDs must survive re-extraction so AI patches, highlights, and reading
 * positions can refer to them across sessions.
 */
let counter = 0

function fnv1a(input: string): string {
  let hash = 0x811c9dc5
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i)
    hash = (hash + ((hash << 1) + (hash << 4) + (hash << 7) + (hash << 8) + (hash << 24))) >>> 0
  }
  return hash.toString(16).padStart(8, '0')
}

export function generateBlockId(seed: string): BlockId {
  counter = (counter + 1) >>> 0
  return `b_${fnv1a(seed)}_${counter.toString(36)}`
}

import type { BlockId } from './blocks'
