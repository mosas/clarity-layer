import type { ProfilePatch, ReadingProfile } from '@clarity/core'
import { validatePatch } from '@clarity/core'
import { detectIntent, buildPatchFromIntent } from '../intent/rule-based'
import type { LLMClient } from '../intent/llm-client'
import { SYSTEM_PROMPT } from '../intent/prompt'

/**
 * Two-stage strategy:
 *   1. Rule-based intent. Always tried first. Free, offline, deterministic.
 *   2. LLM fallback. Only if the user has configured one AND rules didn't match.
 *
 * Either path goes through validatePatch() before reaching the renderer.
 */
export async function generatePatch(
  text: string,
  current: ReadingProfile,
  llm?: LLMClient,
): Promise<ProfilePatch> {
  const intent = detectIntent(text)
  if (intent) {
    const candidate = buildPatchFromIntent(intent)
    return validatePatch(candidate, current).adjustedPatch
  }

  if (llm) {
    const raw = await llm.chat([
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: text },
    ])
    try {
      const parsed = JSON.parse(raw) as ProfilePatch
      return validatePatch(parsed, current).adjustedPatch
    } catch {
      // fall through to noop
    }
  }

  return {
    intent: 'noop',
    patch: {},
    explanation: '没有识别出明确的阅读调整意图，请换一种说法试试，比如“字大一点”或“背景太刺眼”。',
  }
}
