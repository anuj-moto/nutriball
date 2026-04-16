import { useEffect, useRef, useState } from 'react'
import { STATS } from '@/utils/constants'
import { useReveal } from '@/hooks/useReveal'

function AnimatedNumber({ value, suffix }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      setCount(value)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          const duration = 1800
          const steps = 48
          const increment = value / steps
          let current = 0
          const timer = setInterval(() => {
            current += increment
            if (current >= value) {
              setCount(value)
              clearInterval(timer)
            } else {
              setCount(Number.isInteger(value) ? Math.floor(current) : parseFloat(current.toFixed(1)))
            }
          }, duration / steps)
        }
      },
      { threshold: 0.3 }
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [value])

  return (
    <span ref={ref}>
      {Number.isInteger(value) ? count.toLocaleString() : count}
      {suffix}
    </span>
  )
}

export default function StatsSection() {
  const ref = useReveal()

  return (
    <section ref={ref} className="reveal relative bg-forest text-cream overflow-hidden paper-grain">
      {/* Hindi watermark */}
      <span
        lang="hi"
        aria-hidden="true"
        className="font-hindi absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[28vw] md:text-[18vw] leading-none text-cream/[0.03] select-none pointer-events-none whitespace-nowrap"
      >
        विश्वास
      </span>

      {/* Blur pools */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-turmeric/[0.05] blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-forest-soft/40 blur-3xl" />
      </div>

      <div className="page-pad relative py-24 md:py-32">
        <div className="flex flex-col items-center text-center gap-3 mb-16 md:mb-20">
          <span lang="hi" className="font-hindi text-turmeric text-sm md:text-base">
            विश्वास
          </span>
          <span className="text-[10px] md:text-[11px] uppercase tracking-[0.24em] text-cream/50">
            By the numbers
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-14 md:gap-y-0">
          {STATS.map(({ value, suffix, label }, i) => (
            <div
              key={label}
              className={`relative flex flex-col items-center text-center px-4 ${
                i < STATS.length - 1 ? 'md:border-r md:border-hairline-dark' : ''
              }`}
            >
              <p
                className="font-display text-[48px] md:text-[64px] lg:text-[76px] leading-none text-turmeric tracking-[-0.02em]"
                style={{ fontVariationSettings: '"SOFT" 40, "opsz" 144, "wght" 500' }}
              >
                <AnimatedNumber value={value} suffix={suffix} />
              </p>
              <p className="text-[10px] md:text-[11px] uppercase tracking-[0.24em] text-cream/60 mt-4">
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
