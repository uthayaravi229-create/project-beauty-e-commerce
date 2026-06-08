import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Sparkles } from 'lucide-react'

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 lg:grid-cols-2 lg:py-20">
        <div className="animate-float-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 font-accent text-xs font-medium tracking-wide text-primary">
            <Sparkles className="size-3.5" />
            New Spring 2026 Collection
          </span>
          <h1 className="mt-6 text-balance font-heading text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Beauty that <span className="text-gradient">glows</span> from within
          </h1>
          <p className="mt-6 max-w-md text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Discover luxury makeup, skincare, and fragrance from the world&apos;s
            most coveted beauty houses — curated for the radiant you.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/shop"
              className="group inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 font-accent text-sm font-semibold text-primary-foreground shadow-luxury transition-transform hover:scale-[1.03] active:scale-95"
            >
              Shop Now
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-7 py-3.5 font-accent text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
            >
              Explore Brands
            </Link>
          </div>
          <div className="mt-10 flex items-center gap-8">
            <div>
              <p className="font-heading text-2xl font-bold">2M+</p>
              <p className="text-xs text-muted-foreground">Happy customers</p>
            </div>
            <div className="h-10 w-px bg-border" />
            <div>
              <p className="font-heading text-2xl font-bold">800+</p>
              <p className="text-xs text-muted-foreground">Luxury brands</p>
            </div>
            <div className="h-10 w-px bg-border" />
            <div>
              <p className="font-heading text-2xl font-bold">4.9★</p>
              <p className="text-xs text-muted-foreground">Avg. rating</p>
            </div>
          </div>
        </div>

        <div className="relative animate-float-up [animation-delay:150ms]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-luxury">
            <Image
              src="/hero-beauty.png"
              alt="Luxury beauty model with glowing skin"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 hidden rounded-2xl glass p-5 shadow-luxury sm:block">
            <p className="font-accent text-xs text-muted-foreground">Bestseller</p>
            <p className="font-heading text-lg font-bold">Velvet Matte Lip</p>
            <p className="text-sm font-semibold text-primary">$28.00</p>
          </div>
          <div className="absolute -right-4 top-10 hidden rounded-2xl bg-gold px-5 py-3 text-gold-foreground shadow-luxury sm:block">
            <p className="font-heading text-xl font-bold">25%</p>
            <p className="text-[11px] font-medium">OFF Skincare</p>
          </div>
        </div>
      </div>
    </section>
  )
}
