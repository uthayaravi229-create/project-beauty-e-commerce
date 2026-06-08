'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Flame } from 'lucide-react'
import { ProductCard } from '@/components/product-card'
import { products } from '@/lib/data'

function useCountdown(targetHours = 8) {
  const [remaining, setRemaining] = useState(targetHours * 3600)
  useEffect(() => {
    const t = setInterval(() => {
      setRemaining((r) => (r > 0 ? r - 1 : targetHours * 3600))
    }, 1000)
    return () => clearInterval(t)
  }, [targetHours])
  const h = Math.floor(remaining / 3600)
  const m = Math.floor((remaining % 3600) / 60)
  const s = remaining % 60
  return [h, m, s].map((n) => String(n).padStart(2, '0'))
}

export function FlashSale() {
  const [h, m, s] = useCountdown()
  const list = products.filter((p) => p.originalPrice > p.price).slice(0, 4)

  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <div className="overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/10 via-card to-secondary/10 p-6 sm:p-10">
        <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
              <Flame className="size-3.5" /> Flash Sale
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold sm:text-4xl">
              Up to 25% off — ends soon
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden font-accent text-sm font-medium text-muted-foreground sm:block">
              Ends in
            </span>
            <div className="flex items-center gap-2">
              {[h, m, s].map((unit, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="grid size-12 place-items-center rounded-xl bg-foreground font-mono text-lg font-bold text-background">
                    {unit}
                  </span>
                  {i < 2 && <span className="font-bold text-primary">:</span>}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {list.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  )
}
