import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Hero } from '@/components/home/hero'
import { Categories } from '@/components/home/categories'
import { ProductSection } from '@/components/home/product-section'
import { FlashSale } from '@/components/home/flash-sale'
import { LuxuryBanner, BrandStrip } from '@/components/home/luxury-banner'
import { BeautyMagazine } from '@/components/home/beauty-magazine'
import { Reviews } from '@/components/home/reviews'
import { Newsletter } from '@/components/home/newsletter'
import { products } from '@/lib/data'

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <BrandStrip />
      <Categories />
      <ProductSection
        eyebrow="Trending Now"
        title="Our most-loved products"
        filter={products.filter((p) => p.bestseller)}
      />
      <FlashSale />
      <LuxuryBanner />
      <ProductSection
        eyebrow="Just Dropped"
        title="New arrivals"
        filter={products.filter((p) => p.newArrival || true)}
      />
      <BeautyMagazine />
      <Reviews />
      <Newsletter />
      <Footer />
    </main>
  )
}
