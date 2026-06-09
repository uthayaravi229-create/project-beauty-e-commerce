"use client"

import Link from 'next/link'

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <main className="min-h-screen bg-background text-foreground flex items-center justify-center px-4 py-20">
      <div className="max-w-xl rounded-3xl border border-border bg-card p-10 text-center shadow-luxury">
        <h1 className="text-3xl font-bold">Something went wrong</h1>
        <p className="mt-4 text-muted-foreground">{error?.message || 'An unexpected error occurred.'}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            onClick={() => reset()}
            className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
          >
            Try again
          </button>
          <Link
            href="/"
            className="rounded-full border border-border px-6 py-3 text-sm font-semibold transition hover:border-primary"
          >
            Back home
          </Link>
        </div>
      </div>
    </main>
  )
}
