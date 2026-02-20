'use client'

import React from 'react'

interface ErrorProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function Error({ error, reset }: ErrorProps) {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <h1 className="h1 mb-4">Nešto je pošlo po krivu</h1>
        <p className="paragraph-18 mb-6">{error.message || 'Failed to load the page'}</p>
        <button
          onClick={() => reset()}
          className="px-6 py-2 cursor-pointer bg-katalog-black text-white rounded-lg hover:bg-katalog-black/80 transition-colors"
        >
          Pokušaj ponovno
        </button>
      </div>
    </div>
  )
}
