import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Rating({
  value,
  reviews,
  size = 'sm',
}: {
  value: number
  reviews?: number
  size?: 'sm' | 'md'
}) {
  const sizeCls = size === 'sm' ? 'size-3.5' : 'size-4'
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={cn(
              sizeCls,
              i < Math.round(value)
                ? 'fill-gold text-gold'
                : 'fill-muted text-muted',
            )}
          />
        ))}
      </div>
      <span className="text-xs font-medium text-foreground">{value.toFixed(1)}</span>
      {reviews !== undefined && (
        <span className="text-xs text-muted-foreground">({reviews.toLocaleString()})</span>
      )}
    </div>
  )
}
