import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'

const posts = [
  {
    title: 'The 2026 glass skin routine, decoded',
    cat: 'Skincare Guide',
    time: '6 min read',
    image: '/editorial-1.png',
    big: true,
  },
  {
    title: 'How to build your everyday no-makeup look',
    cat: 'Makeup Tips',
    time: '4 min read',
  },
  {
    title: 'Fragrance layering: a beginner&apos;s guide',
    cat: 'Beauty Trends',
    time: '5 min read',
  },
]

export function BeautyMagazine() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <div className="mb-10 flex items-end justify-between">
        <div>
          <p className="font-accent text-sm font-medium uppercase tracking-widest text-primary">
            The Beauty Edit
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold sm:text-4xl">
            Tips, trends & rituals
          </h2>
        </div>
        <Link
          href="/shop"
          className="hidden items-center gap-1 text-sm font-medium hover:text-primary sm:flex"
        >
          All articles <ArrowUpRight className="size-4" />
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Link
          href="#"
          className="group relative overflow-hidden rounded-3xl"
        >
          <Image
            src="/editorial-1.png"
            alt="Glass skin routine editorial"
            width={800}
            height={600}
            className="h-full min-h-80 w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent" />
          <div className="absolute bottom-0 p-8">
            <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
              Skincare Guide
            </span>
            <h3 className="mt-4 max-w-sm text-balance font-heading text-2xl font-bold text-background sm:text-3xl">
              The 2026 glass skin routine, decoded
            </h3>
            <p className="mt-2 text-sm text-background/70">6 min read</p>
          </div>
        </Link>

        <div className="grid gap-6">
          {posts.slice(1).map((p) => (
            <Link
              key={p.title}
              href="#"
              className="group flex items-center gap-5 rounded-2xl border border-border/60 bg-card p-5 transition-all hover:shadow-luxury"
            >
              <div className="grid size-24 shrink-0 place-items-center rounded-xl bg-accent font-heading text-2xl font-bold text-accent-foreground">
                {p.cat.charAt(0)}
              </div>
              <div>
                <span className="font-accent text-xs font-medium uppercase tracking-wider text-primary">
                  {p.cat}
                </span>
                <h3 className="mt-1 text-balance font-heading text-lg font-semibold leading-snug transition-colors group-hover:text-primary">
                  {p.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.time}</p>
              </div>
            </Link>
          ))}
          <Link
            href="#"
            className="group flex items-center gap-5 rounded-2xl border border-border/60 bg-card p-5 transition-all hover:shadow-luxury"
          >
            <div className="grid size-24 shrink-0 place-items-center rounded-xl bg-accent font-heading text-2xl font-bold text-accent-foreground">
              F
            </div>
            <div>
              <span className="font-accent text-xs font-medium uppercase tracking-wider text-primary">
                Beauty Trends
              </span>
              <h3 className="mt-1 text-balance font-heading text-lg font-semibold leading-snug transition-colors group-hover:text-primary">
                Fragrance layering: a beginner&apos;s guide
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">5 min read</p>
            </div>
          </Link>
        </div>
      </div>
    </section>
  )
}
