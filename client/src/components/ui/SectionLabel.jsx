import { cn } from '@/lib/utils'

/**
 * Bilingual section label — tiny Devanagari ornament over English label.
 * Used across every section for consistent editorial rhythm.
 */
export default function SectionLabel({ hi, en, tone = 'dark', align = 'left', className = '' }) {
  const isLight = tone === 'light'

  const hiColor = isLight ? 'text-turmeric' : 'text-turmeric-deep'
  const enColor = isLight ? 'text-cream/60' : 'text-ink-muted'
  const alignClass = align === 'center' ? 'text-center items-center' : 'text-left items-start'

  return (
    <div className={cn('flex flex-col gap-1.5', alignClass, className)}>
      {hi && (
        <span lang="hi" className={cn('font-hindi text-[13px] md:text-sm leading-none', hiColor)}>
          {hi}
        </span>
      )}
      {en && (
        <span className={cn('text-[10px] md:text-[11px] uppercase tracking-[0.24em]', enColor)}>
          {en}
        </span>
      )}
    </div>
  )
}
