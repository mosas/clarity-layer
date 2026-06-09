import type { DeepPartial, ReadingProfile, ProfilePatch } from '@clarity/core'

function deepMerge<T>(base: T, patch: DeepPartial<T>): T {
  if (patch === null || patch === undefined) return base
  if (typeof base !== 'object' || base === null) return (patch as T) ?? base
  if (Array.isArray(base)) return (patch as unknown as T) ?? base
  const out: Record<string, unknown> = { ...(base as Record<string, unknown>) }
  for (const k of Object.keys(patch as object)) {
    const v = (patch as Record<string, unknown>)[k]
    if (v === undefined) continue
    out[k] = typeof v === 'object' && v !== null && !Array.isArray(v)
      ? deepMerge((base as Record<string, unknown>)[k], v as DeepPartial<unknown>)
      : v
  }
  return out as T
}

export function applyPatch(profile: ReadingProfile, patch: ProfilePatch): ReadingProfile {
  return deepMerge(profile, patch.patch)
}
