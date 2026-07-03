import { useEffect, useRef, useCallback } from 'react'
import StarRating from '@/components/ui/StarRating'
import SectionLabel from '@/components/ui/SectionLabel'
import { TESTIMONIALS } from '@/utils/constants'
import { useReveal } from '@/hooks/useReveal'

function TestimonialCard({ name, role, quote, rating }) {
  const initials = name?.charAt(0) || '?'
  return (
    <figure className="shrink-0 w-[320px] md:w-[380px] border-r border-hairline flex flex-col items-center text-center gap-4 py-8 md:py-10 px-8 select-none">
      <span
        aria-hidden="true"
        className="font-display text-turmeric text-[48px] leading-none select-none"
        style={{ fontVariationSettings: '"opsz" 144, "wght" 500' }}
      >
        &ldquo;
      </span>
      <blockquote className="font-display text-ink text-[15px] md:text-[16px] leading-[1.65] italic flex-1">
        {quote}
      </blockquote>
      <div className="mt-auto pt-4 flex flex-col items-center gap-2.5">
        <StarRating rating={rating} size={13} />
        <div className="w-9 h-9 rounded-full bg-forest/10 text-forest font-display flex items-center justify-center text-sm">
          {initials}
        </div>
        <div>
          <p className="text-[12px] uppercase tracking-[0.18em] text-ink">{name}</p>
          <p className="text-[11px] text-ink-muted mt-0.5">{role}</p>
        </div>
      </div>
    </figure>
  )
}

export default function Testimonials() {
  const revealRef = useReveal()
  const trackRef = useRef(null)
  const sectionRef = useRef(null)
  const hoverSpeed = useRef(0)
  const currentSpeed = useRef(0)
  const hoverOffset = useRef(0)
  const raf = useRef(null)

  useEffect(() => {
    const track = trackRef.current
    const section = sectionRef.current
    if (!track || !section) return

    const cardCount = TESTIMONIALS.length
    const firstCard = track.children[0]
    if (!firstCard) return
    const cardW = firstCard.offsetWidth
    const setWidth = cardW * cardCount

    const animate = () => {
      const rect = section.getBoundingClientRect()
      const progress = (window.innerHeight - rect.top) / (rect.height + window.innerHeight)
      const scrollPush = Math.max(0, Math.min(1, progress)) * setWidth * 0.1

      currentSpeed.current += (hoverSpeed.current - currentSpeed.current) * 0.04
      hoverOffset.current += currentSpeed.current

      const raw = scrollPush + hoverOffset.current
      const wrapped = ((raw % setWidth) + setWidth) % setWidth

      track.style.transform = `translate3d(${-wrapped}px, 0, 0)`
      raf.current = requestAnimationFrame(animate)
    }

    raf.current = requestAnimationFrame(animate)
    return () => { if (raf.current) cancelAnimationFrame(raf.current) }
  }, [])

  const handleMouseMove = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width

    if (x > 0.6) {
      hoverSpeed.current = ((x - 0.6) / 0.4) * 1.5
    } else if (x < 0.4) {
      hoverSpeed.current = -(((0.4 - x) / 0.4) * 1.5)
    } else {
      hoverSpeed.current = 0
    }
  }, [])

  const handleMouseLeave = useCallback(() => {
    hoverSpeed.current = 0
  }, [])

  const setSectionRef = useCallback((el) => {
    sectionRef.current = el
    revealRef.current = el
  }, [revealRef])

  return (
    <section ref={setSectionRef} className="reveal bg-cream py-24 md:py-32 lg:py-40 overflow-hidden">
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
      </div>

      <div
        className="relative"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div aria-hidden="true" className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-cream to-transparent z-10 pointer-events-none" />
        <div aria-hidden="true" className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-cream to-transparent z-10 pointer-events-none" />

        <div className="overflow-hidden border-y border-hairline">
          <div
            ref={trackRef}
            className="flex"
            style={{ willChange: 'transform' }}
          >
            {[0, 1, 2].flatMap((copy) =>
              TESTIMONIALS.map((t) => (
                <TestimonialCard key={`${copy}-${t.name}`} {...t} />
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
