import { Slot } from '@radix-ui/react-slot'
import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

/* eslint-disable react-refresh/only-export-components */
const ctaVariants = cva(
  'inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-medium tracking-wide transition-all duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turmeric focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
  {
    variants: {
      variant: {
        primary: 'bg-turmeric text-ink hover:bg-turmeric-deep hover:-translate-y-0.5',
        dark: 'bg-forest text-cream hover:bg-forest-deep hover:-translate-y-0.5',
        outlineCream: 'border border-cream/40 text-cream hover:bg-cream hover:text-forest',
        outlineInk: 'border border-ink/25 text-ink hover:bg-ink hover:text-cream',
        ghost: 'text-ink hover:text-turmeric-deep',
        whatsapp: 'bg-[#25D366] text-white hover:bg-[#1da851] hover:-translate-y-0.5',
      },
      size: {
        sm: 'px-5 py-2.5 text-[13px]',
        md: 'px-7 py-3.5 text-sm',
        lg: 'px-9 py-4 text-[15px]',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
)

export default function CTAButton({ className, variant, size, asChild = false, ...props }) {
  const Comp = asChild ? Slot : 'button'
  return <Comp className={cn(ctaVariants({ variant, size, className }))} {...props} />
}

export { ctaVariants }
