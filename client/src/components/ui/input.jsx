import { cn } from '@/lib/utils'

function Input({ className, type, ...props }) {
  return (
    <input
      type={type}
      className={cn(
        'flex w-full border-b border-hairline bg-transparent px-0 py-3 text-sm text-ink font-display transition-colors placeholder:text-ink-muted/50 placeholder:font-sans placeholder:text-[13px] focus:border-turmeric focus:outline-none disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      {...props}
    />
  )
}

export { Input }
