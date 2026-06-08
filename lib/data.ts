export type Product = {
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

export const products: Product[] = [
  {
    id: 'velvet-matte-lipstick',
    name: 'Velvet Matte Lipstick — Rose Noir',
    brand: 'Lumière',
    category: 'Makeup',
    price: 28,
    originalPrice: 38,
    rating: 4.8,
    reviews: 1240,
    image: '/products/lipstick.png',
    badge: 'Bestseller',
    bestseller: true,
  },
  {
    id: 'radiance-serum',
    name: 'Radiance Vitamin C Serum',
    brand: 'Glow Theory',
    category: 'Skincare',
    price: 54,
    originalPrice: 72,
    rating: 4.9,
    reviews: 2380,
    image: '/products/serum.png',
    badge: '25% Off',
    bestseller: true,
  },
  {
    id: 'silk-foundation',
    name: 'Silk Finish Liquid Foundation',
    brand: 'Lumière',
    category: 'Makeup',
    price: 42,
    originalPrice: 42,
    rating: 4.7,
    reviews: 980,
    image: '/products/foundation.png',
    newArrival: true,
    badge: 'New',
  },
  {
    id: 'rose-eyeshadow-palette',
    name: 'Rose Gold Eyeshadow Palette',
    brand: 'Aurora',
    category: 'Makeup',
    price: 64,
    originalPrice: 80,
    rating: 4.9,
    reviews: 1560,
    image: '/products/palette.png',
    badge: '20% Off',
  },
  {
    id: 'midnight-bloom-perfume',
    name: 'Midnight Bloom Eau de Parfum',
    brand: 'Maison Lumière',
    category: 'Fragrances',
    price: 120,
    originalPrice: 120,
    rating: 4.8,
    reviews: 720,
    image: '/products/perfume.png',
    badge: 'Luxe',
  },
  {
    id: 'hydra-cream',
    name: 'Hydra Glow Moisturizer',
    brand: 'Glow Theory',
    category: 'Skincare',
    price: 46,
    originalPrice: 58,
    rating: 4.6,
    reviews: 1130,
    image: '/products/cream.png',
    badge: '20% Off',
  },
  {
    id: 'volume-mascara',
    name: 'Infinite Volume Mascara',
    brand: 'Aurora',
    category: 'Makeup',
    price: 24,
    originalPrice: 30,
    rating: 4.7,
    reviews: 2010,
    image: '/products/mascara.png',
    bestseller: true,
  },
  {
    id: 'velvet-matte-mauve',
    name: 'Velvet Matte Lipstick — Mauve',
    brand: 'Lumière',
    category: 'Makeup',
    price: 28,
    originalPrice: 28,
    rating: 4.8,
    reviews: 860,
    image: '/products/lipstick.png',
    newArrival: true,
    badge: 'New',
  },
]

export const categories = [
  { name: 'Makeup', count: 1240, desc: 'Lips, eyes, face & more', color: 'oklch(0.62 0.22 1)' },
  { name: 'Skincare', count: 980, desc: 'Serums, creams & treatments', color: 'oklch(0.55 0.2 320)' },
  { name: 'Fragrances', count: 420, desc: 'Eau de parfum & mists', color: 'oklch(0.78 0.13 85)' },
  { name: 'Haircare', count: 560, desc: 'Shampoo, masks & oils', color: 'oklch(0.7 0.15 30)' },
  { name: 'Bath & Body', count: 730, desc: 'Cleanse, scrub & nourish', color: 'oklch(0.6 0.1 200)' },
  { name: 'Beauty Tools', count: 310, desc: 'Brushes, devices & more', color: 'oklch(0.62 0.22 1)' },
]

export const brands = [
  'Lumière',
  'Glow Theory',
  'Aurora',
  'Maison Lumière',
  'Velvet',
  'Étoile',
  'Bloom',
  'Halo Beauty',
]
