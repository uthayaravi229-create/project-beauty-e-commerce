'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  Heart,
  ShoppingBag,
  Truck,
  ShieldCheck,
  RotateCcw,
  Minus,
  Plus,
  Check,
} from 'lucide-react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Rating } from '@/components/rating'
import { ProductCard } from '@/components/product-card'
import { products } from '@/lib/data'
import { cn } from '@/lib/utils'

const tabs = ['Description', 'Ingredients', 'Benefits', 'How to Use', 'Reviews'] as const

const tabContent: Record<string, string> = {
  Description:
    'A weightless, ultra-pigmented formula that glides on like silk and stays put all day. Infused with nourishing botanical oils and vitamin E, it delivers rich, lasting color while keeping skin comfortable and hydrated. Dermatologist-tested, cruelty-free, and crafted in small batches.',
  Ingredients:
    'Hydrogenated Polyisobutene, Vitamin E (Tocopherol), Jojoba Seed Oil, Shea Butter, Squalane, Hyaluronic Acid, Natural Mineral Pigments. Free from parabens, sulfates, and synthetic fragrance.',
  Benefits:
    'Long-wearing up to 12 hours · Intense color payoff · Hydrating, non-drying finish · Buildable coverage · Suitable for all skin types · Vegan & cruelty-free.',
  'How to Use':
    'Start from the center of your lips and blend outward. For a defined look, line lips first. Layer for fuller coverage or blot with a tissue for a soft matte stain. Pairs beautifully with our lip primer.',
  Reviews:
    'Rated 4.8 out of 5 by over 1,200 verified buyers. Customers love the long wear and comfortable feel.',
}

const shades = [
  { name: 'Rose Noir', color: 'oklch(0.45 0.18 10)' },
  { name: 'Mauve', color: 'oklch(0.55 0.12 350)' },
  { name: 'Nude', color: 'oklch(0.7 0.08 40)' },
  { name: 'Berry', color: 'oklch(0.42 0.18 350)' },
]

interface ProductPageClientProps {
  product: {
    id: string
    name: string
    brand: string
    category: string
    price: number
    originalPrice: number
    rating: number
    reviews: number
    image: string
    badge?: string
    bestseller?: boolean
    newArrival?: boolean
  }
}

export default function ProductPageClient({ product }: ProductPageClientProps) {
  const gallery = [product.image, '/products/palette.png', '/products/cream.png']

  const [activeImg, setActiveImg] = useState(0)
  const [tab, setTab] = useState<(typeof tabs)[number]>('Description')
  const [qty, setQty] = useState(1)
  const [shade, setShade] = useState(0)
  const [liked, setLiked] = useState(false)

  const discount =
    product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0

  return (
    <main className="min-h-screen">
      <Navbar />

      <div className="mx-auto max-w-7xl px-4 py-8">
        <nav className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-primary">
            Home
          </Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-primary">
            Shop
          </Link>
          <span>/</span>
          <span className="font-medium text-foreground">{product.name}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-2">
          <div className="flex flex-col-reverse gap-4 sm:flex-row">
            <div className="flex gap-3 sm:flex-col">
              {gallery.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={cn(
                    'relative size-20 overflow-hidden rounded-xl border-2 transition-colors',
                    activeImg === i ? 'border-primary' : 'border-border',
                  )}
                >
                  <Image src={img || '/placeholder.svg'} alt="" fill className="object-cover" />
                </button>
              ))}
            </div>
            <div className="group relative aspect-square flex-1 overflow-hidden rounded-3xl bg-muted/40">
              <Image
                src={gallery[activeImg] || '/placeholder.svg'}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {discount > 0 && (
                <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-sm font-semibold text-primary-foreground">
                  {discount}% OFF
                </span>
              )}
            </div>
          </div>

          <div>
            <span className="font-accent text-sm font-medium uppercase tracking-wider text-primary">
              {product.brand}
            </span>
            <h1 className="mt-2 text-balance font-heading text-3xl font-bold sm:text-4xl">
              {product.name}
            </h1>
            <div className="mt-3">
              <Rating value={product.rating} reviews={product.reviews} size="md" />
            </div>

            <div className="mt-5 flex items-center gap-3">
              <span className="font-heading text-3xl font-bold">${product.price}</span>
              {discount > 0 && (
                <>
                  <span className="text-lg text-muted-foreground line-through">
                    ${product.originalPrice}
                  </span>
                  <span className="rounded-full bg-accent px-2.5 py-1 text-sm font-semibold text-accent-foreground">
                    Save ${product.originalPrice - product.price}
                  </span>
                </>
              )}
            </div>

            <div className="mt-7">
              <p className="text-sm font-semibold">
                Shade: <span className="text-muted-foreground">{shades[shade].name}</span>
              </p>
              <div className="mt-3 flex gap-3">
                {shades.map((s, i) => (
                  <button
                    key={s.name}
                    onClick={() => setShade(i)}
                    aria-label={s.name}
                    className={cn(
                      'grid size-10 place-items-center rounded-full ring-2 ring-offset-2 ring-offset-background transition-all',
                      shade === i ? 'ring-primary' : 'ring-transparent',
                    )}
                    style={{ backgroundColor: s.color }}
                  >
                    {shade === i && <Check className="size-4 text-white" />}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-7 flex items-center gap-4">
              <div className="flex items-center gap-1 rounded-xl border border-border p-1">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="grid size-10 place-items-center rounded-lg transition-colors hover:bg-accent"
                  aria-label="Decrease"
                >
                  <Minus className="size-4" />
                </button>
                <span className="w-10 text-center font-semibold">{qty}</span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  className="grid size-10 place-items-center rounded-lg transition-colors hover:bg-accent"
                  aria-label="Increase"
                >
                  <Plus className="size-4" />
                </button>
              </div>
              <button
                onClick={() => setLiked((v) => !v)}
                className="grid size-12 place-items-center rounded-xl border border-border transition-colors hover:border-primary"
                aria-label="Wishlist"
              >
                <Heart className={cn('size-5', liked && 'fill-primary text-primary')} />
              </button>
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <button onClick={() => {
                // Add to cart logic
                const cartItem = {
                  id: product.id,
                  name: product.name,
                  brand: product.brand,
                  price: product.price,
                  image: product.image,
                  qty,
                  shade: shades[shade].name,
                };
                console.log('Added to cart:', cartItem);
                // TODO: Implement cart state management (Context API or Zustand)
              }} className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary py-4 font-accent font-semibold text-primary-foreground shadow-luxury transition-transform hover:scale-[1.02] active:scale-95">
                <ShoppingBag className="size-5" /> Add to Bag
              </button>
              <button onClick={() => {
                // Buy now logic
                console.log('Buy now clicked for:', product.name);
                // TODO: Implement checkout flow
              }} className="flex-1 rounded-xl border border-foreground bg-foreground py-4 font-accent font-semibold text-background transition-opacity hover:opacity-90">
                Buy Now
              </button>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-3 border-t border-border pt-6">
              {[
                { icon: Truck, label: 'Free shipping over $50' },
                { icon: RotateCcw, label: '30-day easy returns' },
                { icon: ShieldCheck, label: '100% authentic' },
              ].map((b) => (
                <div key={b.label} className="flex flex-col items-center gap-2 text-center">
                  <b.icon className="size-5 text-primary" />
                  <span className="text-xs text-muted-foreground">{b.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16">
          <div className="flex flex-wrap gap-2 border-b border-border">
            {tabs.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={cn(
                  'relative px-4 py-3 font-accent text-sm font-medium transition-colors',
                  tab === t ? 'text-primary' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {t}
                {tab === t && (
                  <span className="absolute inset-x-0 -bottom-px h-0.5 bg-primary" />
                )}
              </button>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-pretty leading-relaxed text-muted-foreground">
            {tabContent[tab]}
          </p>
        </div>

        <div className="mt-20">
          <h2 className="mb-8 font-heading text-2xl font-bold sm:text-3xl">
            You may also love
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {products
              .filter((p) => p.id !== product.id)
              .slice(0, 4)
              .map((p) => (
                <ProductCard key={p.id + p.name} product={p} />
              ))}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
