import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { brands } from '@/lib/data'

export function LuxuryBanner() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <div className="relative overflow-hidden rounded-3xl">
        <Image
          src="/luxury-banner.png"
          alt="Luxury gold and black cosmetics on marble"
          width={1400}
          height={600}
          className="h-[420px] w-full object-cover sm:h-[480px]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/40 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-center gap-5 p-8 sm:p-16">
          <span className="font-accent text-sm font-medium uppercase tracking-[0.2em] text-gold">
            The Luxury Edit
          </span>
          <h2 className="max-w-md text-balance font-heading text-4xl font-bold leading-tight text-background sm:text-5xl">
            Exclusive collections, crafted to perfection
          </h2>
          <p className="max-w-md text-pretty text-background/80">
            Indulge in our curated selection of prestige beauty — limited editions,
            iconic houses, and members-only launches.
          </p>
          <Link
            href="/shop"
            className="group inline-flex w-fit items-center gap-2 rounded-xl bg-gold px-7 py-3.5 font-accent text-sm font-semibold text-gold-foreground transition-transform hover:scale-[1.03]"
          >
            Discover Luxury
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  )
}

export function BrandStrip() {
  return (
    <section className="border-y border-border bg-card py-10">
      <div className="mx-auto max-w-7xl px-4">
        <p className="mb-6 text-center font-accent text-xs font-medium uppercase tracking-widest text-muted-foreground">
          Featured beauty houses
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {brands.map((b) => (
            <Link
              key={b}
              href="/shop"
              className="font-heading text-xl font-semibold text-muted-foreground transition-colors hover:text-foreground sm:text-2xl"
            >
              {b}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
