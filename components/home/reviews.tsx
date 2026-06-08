import { Rating } from '@/components/rating'
import { Quote } from 'lucide-react'

const reviews = [
  {
    name: 'Sofia Martinez',
    role: 'Verified Buyer',
    text: 'The Velvet Matte Lipstick is everything. Long-lasting, gorgeous color, and it never dries out my lips. Lumière has my whole heart.',
    rating: 5,
  },
  {
    name: 'Amara Okafor',
    role: 'Verified Buyer',
    text: 'My skin has completely transformed since using the Radiance Serum. The packaging feels so luxurious and delivery was lightning fast.',
    rating: 5,
  },
  {
    name: 'Priya Sharma',
    role: 'Verified Buyer',
    text: 'Finally a beauty store that feels as premium online as in person. The curation is impeccable — I trust every recommendation.',
    rating: 5,
  },
]

export function Reviews() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <div className="mb-12 text-center">
        <p className="font-accent text-sm font-medium uppercase tracking-widest text-primary">
          Loved by millions
        </p>
        <h2 className="mt-2 font-heading text-3xl font-bold sm:text-4xl">
          What our community says
        </h2>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {reviews.map((r) => (
          <div
            key={r.name}
            className="flex flex-col gap-4 rounded-2xl border border-border/60 bg-card p-7 shadow-soft"
          >
            <Quote className="size-8 text-primary/30" />
            <p className="text-pretty leading-relaxed text-foreground/90">
              &ldquo;{r.text}&rdquo;
            </p>
            <div className="mt-auto flex items-center justify-between pt-4">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-accent font-heading font-bold text-accent-foreground">
                  {r.name.charAt(0)}
                </span>
                <div>
                  <p className="text-sm font-semibold">{r.name}</p>
                  <p className="text-xs text-muted-foreground">{r.role}</p>
                </div>
              </div>
              <Rating value={r.rating} />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
