import { products } from '@/lib/data'
import ProductPageClient from './ProductPageClient'

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === params.id) ?? products[0]

  return <ProductPageClient product={product} />
}
