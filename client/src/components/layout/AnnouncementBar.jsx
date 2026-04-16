import { useState } from 'react'
import { X } from 'lucide-react'
import { LOCALIZED } from '@/utils/constants'

export default function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(() => sessionStorage.getItem('announcement-dismissed') === 'true')

  if (dismissed) return null

  const handleDismiss = () => {
    setDismissed(true)
    sessionStorage.setItem('announcement-dismissed', 'true')
  }

  const items = LOCALIZED.marquee
  const loop = [...items, ...items, ...items]

  const Strip = ({ ariaHidden }) => (
    <div
      className="animate-marquee flex shrink-0 items-center"
      aria-hidden={ariaHidden ? 'true' : undefined}
    >
      {loop.map((item, i) => (
        <span key={i} className="flex items-center gap-6 px-6 whitespace-nowrap">
          <span lang="hi" className="font-hindi text-turmeric text-[13px] leading-none">
            {item.hi}
          </span>
          <span className="text-cream/80 text-[11px] uppercase tracking-[0.2em]">
            {item.en}
          </span>
          <span aria-hidden="true" className="text-turmeric/40 text-xs">◆</span>
        </span>
      ))}
    </div>
  )

  return (
    <div className="bg-forest text-cream py-2.5 overflow-hidden relative z-[60] border-b border-hairline-dark">
      <div className="relative flex">
        <Strip />
        <Strip ariaHidden />
      </div>
      <button
        onClick={handleDismiss}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-cream/50 hover:text-cream transition-colors p-1"
        aria-label="Dismiss announcement"
      >
        <X size={14} strokeWidth={1.5} />
      </button>
    </div>
  )
}
