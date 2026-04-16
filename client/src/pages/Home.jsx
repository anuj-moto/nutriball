import { ArrowRight } from 'lucide-react'
import Hero from '@/components/sections/Hero'
import BenefitsBar from '@/components/sections/BenefitsBar'
import PackagingShowcase from '@/components/sections/PackagingShowcase'
import StatsSection from '@/components/sections/StatsSection'
import Testimonials from '@/components/sections/Testimonials'
import NewsletterSignup from '@/components/sections/NewsletterSignup'
import WhatsAppCTA from '@/components/ui/WhatsAppCTA'
import SectionLabel from '@/components/ui/SectionLabel'
import { useReveal } from '@/hooks/useReveal'
import comboImg from '@/assets/images/combo-products.webp'

function ClosingCTA() {
  const ref = useReveal()

  return (
    <section
      ref={ref}
      className="reveal relative bg-forest text-cream overflow-hidden paper-grain"
    >
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-turmeric/[0.06] blur-3xl" />
      </div>

      <div className="page-pad relative py-24 md:py-32 lg:py-40">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7">
            <SectionLabel hi="शुरू करें" en="Start here" tone="light" />
            <h2
              className="font-display text-[44px] md:text-[60px] lg:text-[72px] leading-[0.95] tracking-[-0.025em] text-cream mt-6"
              style={{ fontVariationSettings: '"SOFT" 80, "opsz" 144, "wght" 500' }}
            >
              Ready to fuel <br />
              <span className="italic text-turmeric">your day?</span>
            </h2>
            <p className="text-cream/70 text-[15px] md:text-base leading-[1.8] mt-8 max-w-md">
              Make the switch to healthier snacking. Your body, your evening tea break, and your
              gym bag will all thank you.
            </p>
            <div className="flex flex-wrap items-center gap-5 mt-10">
              <WhatsAppCTA text="Order on WhatsApp" size="lg" />
              <a
                href="/products"
                className="group inline-flex items-center gap-2 text-cream text-[13px] uppercase tracking-[0.2em] border-b border-cream/30 hover:border-turmeric hover:text-turmeric transition-colors pb-1"
              >
                Explore packs
                <ArrowRight size={14} strokeWidth={1.5} className="transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div aria-hidden="true" className="absolute inset-[10%] rounded-full bg-turmeric/10 blur-3xl" />
            <img
              src={comboImg}
              alt="NutriBalls combo — Gift Box, Canister, and Pouch formats together"
              className="relative w-full max-w-[520px] mx-auto drop-shadow-[0_24px_48px_rgba(0,0,0,0.35)]"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <BenefitsBar />
      <PackagingShowcase />
      <StatsSection />
      <Testimonials />
      <NewsletterSignup />
      <ClosingCTA />
    </>
  )
}
