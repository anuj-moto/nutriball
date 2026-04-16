import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ShieldCheck, Sparkles, Truck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import WhatsAppCTA from '@/components/ui/WhatsAppCTA'
import SmileUnderline from '@/components/ui/SmileUnderline'
import ladduImg from '@/assets/images/Laddu.png'

export default function Hero() {
  const imgRef = useRef(null)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [])

  useEffect(() => {
    if (reduced) return
    let raf
    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        if (imgRef.current) {
          const y = window.scrollY
          imgRef.current.style.transform = `translate3d(0, ${y * -0.08}px, 0) rotate(${y * 0.015}deg)`
        }
        raf = null
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [reduced])

  return (
    <section className="relative bg-forest text-cream overflow-hidden paper-grain">
      {/* Decorative Hindi watermark */}
      <span
        lang="hi"
        aria-hidden="true"
        className="font-hindi absolute top-1/2 right-[-4%] -translate-y-1/2 text-[38vw] md:text-[28vw] lg:text-[22vw] leading-none text-cream/[0.04] select-none pointer-events-none"
        style={{ fontVariationSettings: '"opsz" 144' }}
      >
        लड्डू
      </span>

      {/* Soft blur pools */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[560px] h-[560px] rounded-full bg-turmeric/[0.05] blur-3xl" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[640px] h-[640px] rounded-full bg-forest-soft/30 blur-3xl" />
      </div>

      <div className="page-pad relative pt-20 md:pt-28 lg:pt-36 pb-24 md:pb-32 lg:pb-40 min-h-[calc(100vh-105px)] flex items-center">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-10 w-full items-center">
          {/* Left: copy */}
          <div className="lg:col-span-7 max-w-2xl">
            <div className="flex items-center gap-3 mb-8">
              <span className="h-px w-10 bg-turmeric" />
              <span lang="hi" className="font-hindi text-turmeric text-sm">लड्डू</span>
              <span className="text-cream/50 text-[11px] uppercase tracking-[0.24em]">
                Plant Protein
              </span>
            </div>

            <h1
              className="font-display text-[54px] sm:text-[68px] md:text-[88px] lg:text-[110px] leading-[0.92] tracking-[-0.025em] text-cream"
              style={{ fontVariationSettings: '"SOFT" 80, "opsz" 144, "wght" 500' }}
            >
              Energy Fuel
              <br />
              <span className="italic text-turmeric relative inline-block">
                for&nbsp;Life
                <span className="absolute -bottom-4 md:-bottom-6 left-0 right-0 h-5 md:h-7 text-turmeric">
                  <SmileUnderline strokeWidth={4} />
                </span>
              </span>
            </h1>

            <p className="text-[15px] md:text-base text-cream/70 leading-[1.8] mt-10 md:mt-14 max-w-lg">
              Healthy dry-fruit laddus with <span className="text-turmeric">zero added sugar</span>,
              packed with protein and natural goodness. Handcrafted in small batches, shipped across India.
            </p>

            <div className="flex flex-wrap items-center gap-5 mt-10">
              <WhatsAppCTA text="Order on WhatsApp" size="lg" />
              <Button variant="outlineCream" size="lg" asChild>
                <a href="/products">
                  View Product
                  <ArrowRight size={16} strokeWidth={1.5} />
                </a>
              </Button>
            </div>

            <p className="text-[11px] text-cream/40 tracking-[0.1em] mt-8">
              Starting at <span className="text-turmeric">₹249</span> &nbsp;·&nbsp; Free shipping above ₹500 &nbsp;·&nbsp; FSSAI Certified
            </p>
          </div>

          {/* Right: laddu */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end items-center">
            <div className="relative w-[78vw] max-w-[420px] sm:max-w-[480px] lg:max-w-[560px] aspect-square">
              {/* Turmeric circle backdrop */}
              <div aria-hidden="true" className="absolute inset-[8%] rounded-full bg-turmeric/10 blur-2xl" />
              <div aria-hidden="true" className="absolute inset-[14%] rounded-full border border-turmeric/20" />
              <div aria-hidden="true" className="absolute inset-[22%] rounded-full border border-turmeric/15" />
              <img
                ref={imgRef}
                src={ladduImg}
                alt="NutriBalls dry-fruit laddu — a handcrafted plant-based protein ball"
                className="relative w-full h-full object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.45)]"
                style={{ willChange: 'transform' }}
              />
              {/* Floating annotation chip */}
              <div className="absolute -top-4 right-4 md:top-6 md:right-0 bg-cream text-forest px-4 py-2 rounded-full text-[11px] uppercase tracking-[0.2em] shadow-lg rotate-[5deg]">
                0% Added Sugar
              </div>
              <div className="absolute bottom-4 -left-2 md:bottom-10 md:left-0 bg-turmeric text-ink px-4 py-2 rounded-full text-[11px] uppercase tracking-[0.2em] shadow-lg -rotate-[4deg]">
                Plant Protein
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trust chips on forest */}
      <div className="relative border-t border-hairline-dark">
        <div className="page-pad py-6 md:py-7 grid grid-cols-3 gap-4 md:gap-8 text-center">
          {[
            { Icon: ShieldCheck, label: 'FSSAI Certified' },
            { Icon: Sparkles, label: '0% Added Sugar' },
            { Icon: Truck, label: 'Free Shipping above ₹500' },
          ].map(({ Icon, label }) => (
            <div key={label} className="flex items-center justify-center gap-2.5 text-cream/70">
              <Icon size={16} strokeWidth={1.5} className="text-turmeric shrink-0" />
              <span className="text-[11px] md:text-xs uppercase tracking-[0.18em]">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
