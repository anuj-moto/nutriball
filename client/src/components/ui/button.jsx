/* eslint-disable react-refresh/only-export-components */
import { Slot } from '@radix-ui/react-slot'
import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full tracking-wide transition-all duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turmeric focus-visible:ring-offset-2 focus-visible:ring-offset-cream disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
  {
    variants: {
      variant: {
        default: 'bg-turmeric text-ink hover:bg-turmeric-deep hover:-translate-y-0.5',
        primary: 'bg-turmeric text-ink hover:bg-turmeric-deep hover:-translate-y-0.5',
        dark: 'bg-forest text-cream hover:bg-forest-deep hover:-translate-y-0.5',
        secondary: 'bg-cream-soft text-ink border border-hairline hover:border-ink/40',
        outline: 'border border-ink/25 text-ink hover:bg-ink hover:text-cream bg-transparent',
        outlineCream: 'border border-cream/40 text-cream hover:bg-cream hover:text-forest bg-transparent',
        ghost: 'hover:text-turmeric-deep bg-transparent text-ink',
        link: 'text-forest underline-offset-4 hover:underline',
        whatsapp: 'bg-[#25D366] text-white hover:bg-[#1da851] hover:-translate-y-0.5',
        accent: 'bg-turmeric text-ink hover:bg-turmeric-deep hover:-translate-y-0.5',
      },
      size: {
        default: 'px-7 py-3.5 text-sm',
        sm: 'px-5 py-2.5 text-[13px]',
        lg: 'px-9 py-4 text-[15px]',
        icon: 'p-3',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

function Button({ className, variant, size, asChild = false, ...props }) {
  const Comp = asChild ? Slot : 'button'
  return <Comp className={cn(buttonVariants({ variant, size, className }))} {...props} />
}

export { Button, buttonVariants }
