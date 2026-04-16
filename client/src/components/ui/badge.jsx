/* eslint-disable react-refresh/only-export-components */
import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-full text-[11px] uppercase tracking-[0.18em] transition-colors',
  {
    variants: {
      variant: {
        default: 'border border-hairline text-ink-muted px-4 py-1.5 bg-cream-soft',
        turmeric: 'border border-turmeric/40 text-turmeric-deep px-4 py-1.5 bg-turmeric/10',
        forest: 'bg-forest text-cream px-4 py-1.5',
        outline: 'border border-hairline text-ink-muted px-4 py-1.5',
        muted: 'text-ink-muted/70',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

function Badge({ className, variant, ...props }) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
