import StarRating from '@/components/ui/StarRating'
import SectionLabel from '@/components/ui/SectionLabel'
import { TESTIMONIALS } from '@/utils/constants'
import { useReveal } from '@/hooks/useReveal'

function TestimonialCard({ name, role, quote, rating }) {
  const initials = name?.charAt(0) || '?'
  return (
    <figure className="bg-cream-soft border border-hairline p-8 md:p-10 flex flex-col gap-6 break-inside-avoid mb-8 transition-all duration-[350ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(31,58,43,0.06)]">
      <span
        aria-hidden="true"
        className="font-display text-turmeric text-[64px] leading-none -mb-4 select-none"
        style={{ fontVariationSettings: '"opsz" 144, "wght" 500' }}
      >
        &ldquo;
      </span>
      <blockquote className="font-display text-ink text-[17px] md:text-[19px] leading-[1.55] italic">
        {quote}
      </blockquote>
      <div className="mt-auto pt-6 border-t border-hairline flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-full bg-forest/10 text-forest font-display flex items-center justify-center text-sm shrink-0">
            {initials}
          </div>
          <div className="min-w-0">
            <p className="text-[13px] text-ink truncate">{name}</p>
            <p className="text-[11px] text-ink-muted truncate">{role}</p>
          </div>
        </div>
        <StarRating rating={rating} size={13} />
      </div>
    </figure>
  )
}

export default function Testimonials() {
  const ref = useReveal()

  return (
    <section ref={ref} className="reveal bg-cream py-24 md:py-32 lg:py-40">
      <div className="page-pad">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14 md:mb-20">
          <SectionLabel hi="प्रशंसा" en="From our customers" />
          <div className="md:max-w-xl md:text-right">
            <h2
              className="font-display text-[40px] md:text-[56px] lg:text-[64px] leading-[0.95] tracking-[-0.02em] text-ink"
              style={{ fontVariationSettings: '"SOFT" 80, "opsz" 144, "wght" 500' }}
            >
              Kind words, <span className="italic text-turmeric-deep">real stories.</span>
            </h2>
            <div className="flex items-center gap-3 mt-6 md:justify-end">
              <StarRating rating={5} size={16} />
              <span className="text-sm text-ink-muted">4.8 from 50+ reviews</span>
            </div>
          </div>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 md:gap-8">
          {TESTIMONIALS.map((t) => (
            <TestimonialCard key={t.name} {...t} />
          ))}
        </div>
      </div>
    </section>
  )
}
