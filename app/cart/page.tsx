'use client';

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Minus, Plus, X, Tag, ArrowRight, ShoppingBag } from 'lucide-react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { products } from '@/lib/data'

type CartItem = {
  id: string
  name: string
  brand: string
  price: number
  image: string
  qty: number
  shade: string
}

const initialCart: CartItem[] = [
  { ...products[0], qty: 1, shade: 'Rose Noir' },
  { ...products[1], qty: 2, shade: 'Default' },
  { ...products[3], qty: 1, shade: 'Default' },
]

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>(initialCart)
  const [coupon, setCoupon] = useState('')
  const [applied, setApplied] = useState(false)

  const updateQty = (id: string, delta: number) =>
    setCart((c) =>
      c.map((i) => (i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i)),
    )
  const remove = (id: string) => setCart((c) => c.filter((i) => i.id !== id))

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0)
  const discount = applied ? Math.round(subtotal * 0.15) : 0
  const shipping = subtotal > 50 ? 0 : 6
  const total = subtotal - discount + shipping

  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="mx-auto max-w-7xl px-4 py-10">
        <h1 className="font-heading text-4xl font-bold">Shopping Bag</h1>
        <p className="mt-1 text-muted-foreground">{cart.length} items in your bag</p>

        {cart.length === 0 ? (
          <div className="mt-16 flex flex-col items-center gap-4 text-center">
            <ShoppingBag className="size-16 text-muted-foreground/40" />
            <p className="font-heading text-2xl font-bold">Your bag is empty</p>
            <Link
              href="/shop"
              className="rounded-xl bg-primary px-7 py-3 font-accent font-semibold text-primary-foreground"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-8 lg:grid-cols-3">
            {/* Items */}
            <div className="lg:col-span-2">
              <div className="flex flex-col gap-4">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 rounded-2xl border border-border/60 bg-card p-4"
                  >
                    <div className="relative size-24 shrink-0 overflow-hidden rounded-xl bg-muted/40 sm:size-28">
                      <Image
                        src={item.image || '/placeholder.svg'}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-accent text-xs uppercase tracking-wider text-muted-foreground">
                            {item.brand}
                          </p>
                          <h3 className="text-sm font-semibold sm:text-base">{item.name}</h3>
                          {item.shade !== 'Default' && (
                            <p className="mt-0.5 text-xs text-muted-foreground">
                              Shade: {item.shade}
                            </p>
                          )}
                        </div>
                        <button
                          onClick={() => remove(item.id)}
                          className="text-muted-foreground transition-colors hover:text-destructive"
                          aria-label="Remove"
                        >
                          <X className="size-5" />
                        </button>
                      </div>
                      <div className="mt-auto flex items-center justify-between pt-3">
                        <div className="flex items-center gap-1 rounded-lg border border-border p-0.5">
                          <button
                            onClick={() => updateQty(item.id, -1)}
                            className="grid size-8 place-items-center rounded-md hover:bg-accent"
                            aria-label="Decrease"
                          >
                            <Minus className="size-3.5" />
                          </button>
                          <span className="w-8 text-center text-sm font-semibold">
                            {item.qty}
                          </span>
                          <button
                            onClick={() => updateQty(item.id, 1)}
                            className="grid size-8 place-items-center rounded-md hover:bg-accent"
                            aria-label="Increase"
                          >
                            <Plus className="size-3.5" />
                          </button>
                        </div>
                        <span className="font-heading text-lg font-bold">
                          ${item.price * item.qty}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-28 rounded-2xl border border-border/60 bg-card p-6">
                <h2 className="font-heading text-xl font-bold">Order Summary</h2>

                {/* Coupon */}
                <div className="mt-5 flex gap-2">
                  <div className="flex flex-1 items-center gap-2 rounded-xl border border-border px-3 py-2.5">
                    <Tag className="size-4 text-muted-foreground" />
                    <input
                      value={coupon}
                      onChange={(e) => setCoupon(e.target.value)}
                      placeholder="Promo code"
                      className="w-full bg-transparent text-sm outline-none"
                    />
                  </div>
                  <button
                    onClick={() => setApplied(coupon.trim().length > 0)}
                    className="rounded-xl bg-foreground px-4 text-sm font-semibold text-background"
                  >
                    Apply
                  </button>
                </div>
                {applied && (
                  <p className="mt-2 text-xs font-medium text-primary">
                    Promo applied — 15% off!
                  </p>
                )}

                <div className="mt-6 flex flex-col gap-3 border-t border-border pt-5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-medium">${subtotal}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-primary">
                      <span>Discount</span>
                      <span>-${discount}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="font-medium">
                      {shipping === 0 ? 'Free' : `$${shipping}`}
                    </span>
                  </div>
                  <div className="mt-2 flex justify-between border-t border-border pt-4 text-base font-bold">
                    <span>Total</span>
                    <span className="font-heading text-xl">${total}</span>
                  </div>
                </div>

                <button onClick={() => {
                  // Checkout logic
                  console.log('Checkout clicked with total:', total);
                  // TODO: Implement checkout flow (payment processing, order confirmation)
                }} className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-4 font-accent font-semibold text-primary-foreground shadow-luxury transition-transform hover:scale-[1.02] active:scale-95">
                  Checkout <ArrowRight className="size-4" />
                </button>
                <Link
                  href="/shop"
                  className="mt-3 block text-center text-sm text-muted-foreground hover:text-primary"
                >
                  Continue shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </main>
  )
}
