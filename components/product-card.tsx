'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Heart, ShoppingBag } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Rating } from '@/components/rating'
import type { Product } from '@/lib/data'

export function ProductCard({ product }: { product: Product }) {
  const [liked, setLiked] = useState(false)
  const discount =
    product.originalPrice > product.price
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) * 100,
        )
      : 0

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-border/60 bg-card transition-all duration-500 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-luxury">
      <div className="relative aspect-square overflow-hidden bg-muted/40">
        <Link href={`/product/${product.id}`}>
          <Image
            src={product.image || '/placeholder.svg'}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
        </Link>

        {product.badge && (
          <span
            className={cn(
              'absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wide',
              product.badge === 'New'
                ? 'bg-secondary text-secondary-foreground'
                : product.badge === 'Luxe'
                  ? 'bg-gold text-gold-foreground'
                  : 'bg-primary text-primary-foreground',
            )}
          >
            {product.badge}
          </span>
        )}

        <button
          onClick={() => setLiked((v) => !v)}
          aria-label="Add to wishlist"
          className="absolute right-3 top-3 grid size-9 place-items-center rounded-full glass shadow-soft transition-transform active:scale-90"
        >
          <Heart
            className={cn(
              'size-4 transition-colors',
              liked ? 'fill-primary text-primary' : 'text-foreground',
            )}
          />
        </button>

        <button onClick={() => {
          // Add to cart logic
          console.log('Added to cart:', product.name);
          // TODO: Implement cart state management (Context API or Zustand)
        }} className="absolute inset-x-3 bottom-3 flex translate-y-4 items-center justify-center gap-2 rounded-xl bg-foreground py-2.5 text-sm font-medium text-background opacity-0 shadow-soft transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <ShoppingBag className="size-4" />
          Add to Bag
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <span className="font-accent text-xs font-medium uppercase tracking-wider text-muted-foreground">
          {product.brand}
        </span>
        <Link
          href={`/product/${product.id}`}
          className="line-clamp-2 text-sm font-semibold leading-snug text-foreground transition-colors hover:text-primary"
        >
          {product.name}
        </Link>
        <div className="mt-0.5">
          <Rating value={product.rating} reviews={product.reviews} />
        </div>
        <div className="mt-auto flex items-center gap-2 pt-2">
          <span className="text-base font-bold text-foreground">${product.price}</span>
          {discount > 0 && (
            <>
              <span className="text-sm text-muted-foreground line-through">
                ${product.originalPrice}
              </span>
              <span className="text-xs font-semibold text-primary">{discount}% off</span>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
