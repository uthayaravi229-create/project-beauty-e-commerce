import { Mail, Gift } from 'lucide-react'

export function Newsletter() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <div className="relative overflow-hidden rounded-3xl bg-foreground px-6 py-14 text-background sm:px-16">
        <div className="relative z-10 mx-auto max-w-xl text-center">
          <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-primary/20">
            <Gift className="size-7 text-primary" />
          </span>
          <h2 className="mt-6 text-balance font-heading text-3xl font-bold sm:text-4xl">
            Get 15% off your first order
          </h2>
          <p className="mx-auto mt-3 max-w-md text-pretty text-background/70">
            Join the Lumière list for early access to launches, exclusive offers,
            and beauty tips from our experts.
          </p>
          <form className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
            <div className="flex flex-1 items-center gap-2 rounded-xl bg-background/10 px-4 py-3 ring-1 ring-background/20 focus-within:ring-primary">
              <Mail className="size-5 text-background/60" />
              <input
                type="email"
                placeholder="Your email address"
                className="w-full bg-transparent text-sm text-background outline-none placeholder:text-background/50"
              />
            </div>
            <button
              type="submit"
              className="rounded-xl bg-primary px-7 py-3 font-accent text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03] active:scale-95"
            >
              Subscribe
            </button>
          </form>
          <p className="mt-4 text-xs text-background/50">
            By subscribing you agree to our Privacy Policy. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </section>
  )
}
