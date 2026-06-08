import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { ProductCard } from '@/components/product-card'
import { products } from '@/lib/data'

export function ProductSection({
  eyebrow,
  title,
  filter,
  href = '/shop',
}: {
  eyebrow: string
  title: string
  filter?: (typeof products)[number][]
  href?: string
}) {
  const list = (filter ?? products).slice(0, 4)
  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <div className="mb-10 flex items-end justify-between">
        <div>
          <p className="font-accent text-sm font-medium uppercase tracking-widest text-primary">
            {eyebrow}
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold sm:text-4xl">{title}</h2>
        </div>
        <Link
          href={href}
          className="flex items-center gap-1 text-sm font-medium text-foreground hover:text-primary"
        >
          View all <ArrowUpRight className="size-4" />
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {list.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  )
}
