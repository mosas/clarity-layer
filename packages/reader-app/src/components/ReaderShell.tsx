import type { ReactNode } from 'react'
import { ComfortTuner } from './ComfortTuner'

/**
 * Fluid frame around the article. Line length lives on the article,
 * from profile CSS variables. This shell has no fixed width.
 * The tuner overlays; it does not reflow the column.
 */
export function ReaderShell({ children }: { children: ReactNode }) {
  return (
    <div className="clarity-reader">
      {children}
      <ComfortTuner />
    </div>
  )
}
