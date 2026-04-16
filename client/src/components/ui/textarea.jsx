import { cn } from '@/lib/utils'

function Textarea({ className, ...props }) {
  return (
    <textarea
      className={cn(
        'flex w-full border-b border-hairline bg-transparent px-0 py-3 text-sm text-ink transition-colors placeholder:text-ink-muted/50 placeholder:text-[13px] focus:border-turmeric focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 resize-none',
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
