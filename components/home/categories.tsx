import Link from 'next/link'
import { categories } from '@/lib/data'
import { ArrowUpRight } from 'lucide-react'

export function Categories() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <div className="mb-10 flex items-end justify-between">
        <div>
          <p className="font-accent text-sm font-medium uppercase tracking-widest text-primary">
            Shop by Category
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold sm:text-4xl">
            Find your beauty ritual
          </h2>
        </div>
        <Link
          href="/shop"
          className="hidden items-center gap-1 text-sm font-medium text-foreground hover:text-primary sm:flex"
        >
          View all <ArrowUpRight className="size-4" />
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {categories.map((cat) => (
          <Link
            key={cat.name}
            href="/shop"
            className="group relative flex flex-col items-center gap-3 overflow-hidden rounded-2xl border border-border/60 bg-card p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-luxury"
          >
            <span
              className="grid size-14 place-items-center rounded-full text-lg font-bold text-white transition-transform duration-300 group-hover:scale-110"
              style={{ backgroundColor: cat.color }}
            >
              {cat.name.charAt(0)}
            </span>
            <div>
              <h3 className="text-sm font-semibold">{cat.name}</h3>
              <p className="mt-0.5 text-xs text-muted-foreground">{cat.count} items</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
