'use client';

import { useMemo, useState } from 'react'
import { SlidersHorizontal, ChevronDown, X } from 'lucide-react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ProductCard } from '@/components/product-card'
import { products, categories, brands } from '@/lib/data'
import { cn } from '@/lib/utils'

const sortOptions = [
  'Popularity',
  'Newest',
  'Best Rated',
  'Price: Low to High',
  'Price: High to Low',
]

function FilterGroup({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  const [open, setOpen] = useState(true)
  return (
    <div className="border-b border-border py-5">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between text-sm font-semibold"
      >
        {title}
        <ChevronDown
          className={cn('size-4 transition-transform', open && 'rotate-180')}
        />
      </button>
      {open && <div className="mt-4 flex flex-col gap-2.5">{children}</div>}
    </div>
  )
}

function Check({ label, count }: { label: string; count?: number }) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground">
      <input
        type="checkbox"
        className="size-4 rounded border-border accent-primary"
      />
      <span className="flex-1">{label}</span>
      {count !== undefined && (
        <span className="text-xs text-muted-foreground/70">{count}</span>
      )}
    </label>
  )
}

function FilterSidebar() {
  return (
    <div>
      <FilterGroup title="Category">
        {categories.map((c) => (
          <Check key={c.name} label={c.name} count={c.count} />
        ))}
      </FilterGroup>
      <FilterGroup title="Brand">
        {brands.slice(0, 6).map((b) => (
          <Check key={b} label={b} />
        ))}
      </FilterGroup>
      <FilterGroup title="Price">
        {['Under $25', '$25 - $50', '$50 - $100', 'Over $100'].map((p) => (
          <Check key={p} label={p} />
        ))}
      </FilterGroup>
      <FilterGroup title="Rating">
        {['4★ & above', '3★ & above', '2★ & above'].map((r) => (
          <Check key={r} label={r} />
        ))}
      </FilterGroup>
      <FilterGroup title="Concern">
        {['Hydration', 'Anti-aging', 'Brightening', 'Acne', 'Sensitive'].map((c) => (
          <Check key={c} label={c} />
        ))}
      </FilterGroup>
    </div>
  )
}

export default function ShopPage() {
  const [sort, setSort] = useState(sortOptions[0])
  const [sortOpen, setSortOpen] = useState(false)
  const [mobileFilters, setMobileFilters] = useState(false)
  const [activeCat, setActiveCat] = useState('All')

  const filtered = useMemo(() => {
    let list = activeCat === 'All' ? products : products.filter((p) => p.category === activeCat)
    list = [...list]
    if (sort === 'Price: Low to High') list.sort((a, b) => a.price - b.price)
    else if (sort === 'Price: High to Low') list.sort((a, b) => b.price - a.price)
    else if (sort === 'Best Rated') list.sort((a, b) => b.rating - a.rating)
    return list
  }, [activeCat, sort])

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Header */}
      <div className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-10">
          <nav className="mb-3 flex items-center gap-2 text-sm text-muted-foreground">
            <span>Home</span>
            <span>/</span>
            <span className="font-medium text-foreground">Shop</span>
          </nav>
          <h1 className="font-heading text-4xl font-bold sm:text-5xl">
            Shop all beauty
          </h1>
          <p className="mt-2 text-muted-foreground">
            {filtered.length} products · Free shipping over $50
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {['All', ...categories.map((c) => c.name)].map((c) => (
              <button
                key={c}
                onClick={() => setActiveCat(c)}
                className={cn(
                  'rounded-full border px-4 py-2 font-accent text-sm font-medium transition-colors',
                  activeCat === c
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-background hover:border-primary/40',
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl gap-8 px-4 py-10">
        {/* Desktop sidebar */}
        <aside className="hidden w-64 shrink-0 lg:block">
          <div className="sticky top-28">
            <h2 className="mb-2 flex items-center gap-2 font-heading text-lg font-bold">
              <SlidersHorizontal className="size-4" /> Filters
            </h2>
            <FilterSidebar />
          </div>
        </aside>

        <div className="flex-1">
          {/* Toolbar */}
          <div className="mb-6 flex items-center justify-between gap-4">
            <button
              onClick={() => setMobileFilters(true)}
              className="flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-medium lg:hidden"
            >
              <SlidersHorizontal className="size-4" /> Filters
            </button>
            <div className="relative ml-auto">
              <button
                onClick={() => setSortOpen((v) => !v)}
                className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-medium"
              >
                Sort: {sort}
                <ChevronDown className="size-4" />
              </button>
              {sortOpen && (
                <div className="absolute right-0 top-full z-20 mt-2 w-52 overflow-hidden rounded-xl border border-border bg-popover shadow-luxury">
                  {sortOptions.map((o) => (
                    <button
                      key={o}
                      onClick={() => {
                        setSort(o)
                        setSortOpen(false)
                      }}
                      className={cn(
                        'block w-full px-4 py-2.5 text-left text-sm transition-colors hover:bg-accent',
                        sort === o && 'font-semibold text-primary',
                      )}
                    >
                      {o}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((p) => (
              <ProductCard key={p.id + p.name} product={p} />
            ))}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      {mobileFilters && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
            onClick={() => setMobileFilters(false)}
          />
          <div className="absolute right-0 top-0 h-full w-80 overflow-y-auto bg-background p-6 shadow-luxury">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-heading text-xl font-bold">Filters</h2>
              <button onClick={() => setMobileFilters(false)} aria-label="Close">
                <X className="size-6" />
              </button>
            </div>
            <FilterSidebar />
            <button
              onClick={() => setMobileFilters(false)}
              className="mt-6 w-full rounded-xl bg-primary py-3 font-accent text-sm font-semibold text-primary-foreground"
            >
              Show {filtered.length} results
            </button>
          </div>
        </div>
      )}

      <Footer />
    </main>
  )
}
