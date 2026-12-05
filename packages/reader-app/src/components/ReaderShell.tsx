import type { ReactNode } from 'react'

/**
 * Fluid frame around the article. Line length lives on the article,
 * from profile CSS variables. This shell has no fixed width.
 */
export function ReaderShell({ children }: { children: ReactNode }) {
  return (
    <div className="clarity-reader">
      {children}
    </div>
  )
}
