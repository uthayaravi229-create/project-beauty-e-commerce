'use client';

import { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
  Moon,
  Sun,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const navLinks = [
  { label: 'Shop', href: '/shop' },
  { label: 'Categories', href: '/shop' },
  { label: 'Brands', href: '/shop' },
  { label: 'New Arrivals', href: '/shop' },
  { label: 'Luxury', href: '/shop' },
  { label: 'Offers', href: '/shop' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [dark, setDark] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const toggleDark = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
  }

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        scrolled ? 'glass border-b border-border/60 shadow-soft' : 'bg-transparent',
      )}
    >
      <div className="mx-auto hidden max-w-7xl items-center justify-between px-4 py-2 text-xs tracking-wide text-muted-foreground md:flex">
        <span>Complimentary samples with every order</span>
        <span>Free express shipping over $50 · 30-day returns</span>
      </div>
      <div className="border-t border-border/40">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4">
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="size-6" />
            </button>
            <Link href="/" className="flex items-center gap-2">
              <span className="font-heading text-2xl font-bold tracking-tight">
                Lumi<span className="text-gradient">ère</span>
              </span>
            </Link>
          </div>

          <nav className="hidden items-center gap-7 lg:flex">
            {navLinks.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                className="group relative font-accent text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-primary transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <div className="hidden items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-2 md:flex">
              <Search className="size-4 text-muted-foreground" />
              <input
                placeholder="Search beauty..."
                className="w-28 bg-transparent text-sm outline-none placeholder:text-muted-foreground lg:w-44"
              />
            </div>
            <button
              onClick={toggleDark}
              className="rounded-full p-2.5 transition-colors hover:bg-accent"
              aria-label="Toggle dark mode"
            >
              {dark ? <Sun className="size-5" /> : <Moon className="size-5" />}
            </button>
            <Link
              href="/login"
              className="hidden rounded-full p-2.5 transition-colors hover:bg-accent sm:block"
              aria-label="Account"
            >
              <User className="size-5" />
            <span className="sr-only">Account</span>
            </Link>
            <Link
              href="/wishlist"
              className="relative rounded-full p-2.5 transition-colors hover:bg-accent"
              aria-label="Wishlist"
            >
              <Heart className="size-5" />
              <span className="absolute right-1 top-1 size-2 rounded-full bg-primary" />
            </Link>
            <Link
              href="/cart"
              className="relative rounded-full p-2.5 transition-colors hover:bg-accent"
              aria-label="Cart"
            >
              <ShoppingBag className="size-5" />
              <span className="absolute -right-0.5 -top-0.5 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                3
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <div className="absolute left-0 top-0 h-full w-72 animate-float-up bg-background p-6 shadow-luxury">
            <div className="mb-8 flex items-center justify-between">
              <span className="font-heading text-xl font-bold">
                Lumi<span className="text-gradient">ère</span>
              </span>
              <button onClick={() => setOpen(false)} aria-label="Close menu">
                <X className="size-6" />
              </button>
            </div>
            <nav className="flex flex-col gap-1">
              {navLinks.map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 font-accent text-base font-medium transition-colors hover:bg-accent"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  )
}
