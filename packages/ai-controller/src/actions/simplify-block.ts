import type { ReadingBlock } from '@clarity/core'
import type { LLMClient } from '../intent/llm-client'

/**
 * P1 reading action: Simplify.
 *
 * Returns AI output bound back to source block ids so the renderer can link
 * any AI sentence to the original block (\"never let the summary float\").
 */
export async function simplify_block_run(
  blocks: ReadingBlock[],
  llm: LLMClient,
): Promise<{ text: string; sourceBlockIds: string[] }> {
  const sourceBlockIds = blocks.map(b => b.id)
  const flat = blocks
    .map(b => 'type' in b && b.type === 'paragraph' ? '' : '')
    .join('\\n')
  const out = await llm.chat([
    { role: 'system', content: 'Simplify the user-selected reading blocks. Stay faithful to the source. Return plain text.' },
    { role: 'user', content: flat || JSON.stringify(blocks) },
  ])
  return { text: out, sourceBlockIds }
}
