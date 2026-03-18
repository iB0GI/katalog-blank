'use client'

import { useEffect } from 'react'

const SIENNA_URL =
  'https://cdn.jsdelivr.net/npm/sienna-accessibility@latest/dist/sienna-accessibility.umd.js'

/**
 * Loads Sienna accessibility widget only after React has fully hydrated.
 * Sienna mutates the DOM (data-asw-org-*, style) which causes React hydration mismatch
 * if it runs before/during hydration. We use a fixed delay to ensure hydration completes.
 */
export function SiennaLoader() {
  useEffect(() => {
    const script = document.createElement('script')
    script.src = SIENNA_URL
    script.defer = true
    script.async = true

    // Fixed 1.5s delay ensures React hydration completes before Sienna modifies DOM.
    // requestIdleCallback can fire too early when React yields during concurrent hydration.
    const id = setTimeout(() => {
      document.body.appendChild(script)
    }, 1500)

    return () => {
      clearTimeout(id)
      script.remove()
    }
  }, [])

  return null
}
