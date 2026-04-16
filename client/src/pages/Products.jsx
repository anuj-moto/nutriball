import { ArrowDown } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import SmileUnderline from '@/components/ui/SmileUnderline'
import WhatsAppCTA from '@/components/ui/WhatsAppCTA'
import IngredientsDiagram from '@/components/sections/IngredientsDiagram'
import NutritionCard from '@/components/sections/NutritionCard'
import PackagingShowcase from '@/components/sections/PackagingShowcase'
import { BENEFITS } from '@/utils/constants'
import { useReveal } from '@/hooks/useReveal'
import ladduImg from '@/assets/images/Laddu.png'

function ProductHero() {
  const ref = useReveal()

  return (
    <section ref={ref} className="reveal relative bg-cream py-24 md:py-32 lg:py-40 overflow-hidden paper-grain">
      <div className="page-pad relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7 max-w-2xl">
            <SectionLabel hi="उत्पाद" en="Our signature laddu" />
            <h1
              className="font-display text-[56px] md:text-[80px] lg:text-[104px] leading-[0.95] tracking-[-0.025em] text-ink mt-8"
              style={{ fontVariationSettings: '"SOFT" 80, "opsz" 144, "wght" 500' }}
            >
              Dry Fruit <br />
              <span className="italic text-turmeric-deep relative inline-block">
                Laddu
                <span className="absolute -bottom-3 md:-bottom-5 left-0 right-0 h-5 md:h-7 text-turmeric">
                  <SmileUnderline strokeWidth={4} />
                </span>
              </span>
            </h1>

            <p className="text-[15px] md:text-base text-ink-muted leading-[1.8] mt-10 max-w-lg">
              A blend of premium dry fruits, nuts, and seeds — handcrafted into perfectly shaped
              laddus. Date-sweetened, power packed, and shipped in small batches so every bite is
              fresh.
            </p>

            <div className="flex flex-wrap gap-2.5 mt-10">
              {BENEFITS.map(({ label }) => (
                <span
                  key={label}
                  className="text-[11px] uppercase tracking-[0.18em] text-ink bg-cream-soft border border-hairline px-4 py-2 rounded-full"
                >
                  {label}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-5 mt-12">
              <WhatsAppCTA text="Order on WhatsApp" size="lg" />
              <a
                href="#packs"
                className="group inline-flex items-center gap-2 text-ink text-[13px] uppercase tracking-[0.2em] border-b border-ink/30 hover:border-turmeric-deep hover:text-turmeric-deep pb-1 transition-colors"
              >
                View all packs
                <ArrowDown size={14} strokeWidth={1.5} className="transition-transform group-hover:translate-y-0.5" />
              </a>
            </div>

            <p className="text-[11px] text-ink-muted tracking-[0.1em] mt-10">
              Starting at <span className="text-turmeric-deep">₹249</span> &nbsp;·&nbsp; Free shipping above ₹500 &nbsp;·&nbsp; FSSAI Certified
            </p>
          </div>

          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-[72vw] max-w-[440px] lg:max-w-[520px] aspect-square">
              <div aria-hidden="true" className="absolute inset-[6%] rounded-full bg-turmeric/15 blur-3xl" />
              <div aria-hidden="true" className="absolute inset-[14%] rounded-full border border-turmeric/30" />
              <div aria-hidden="true" className="absolute inset-[22%] rounded-full border border-turmeric/20" />
              <img
                src={ladduImg}
                alt="NutriBalls Dry Fruit Laddu"
                className="relative w-full h-full object-contain drop-shadow-[0_24px_48px_rgba(31,58,43,0.18)]"
              />
              <div className="absolute -top-2 right-0 md:top-6 bg-forest text-cream px-4 py-2 rounded-full text-[11px] uppercase tracking-[0.2em] shadow-lg rotate-[5deg]">
                13g Protein
              </div>
              <div className="absolute bottom-6 -left-2 md:bottom-12 bg-turmeric text-ink px-4 py-2 rounded-full text-[11px] uppercase tracking-[0.2em] shadow-lg -rotate-[4deg]">
                0% Added Sugar
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ClosingBar() {
  return (
    <section className="bg-forest text-cream paper-grain">
      <div className="page-pad py-16 md:py-20 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
        <div>
          <p lang="hi" className="font-hindi text-turmeric text-sm mb-2">
            तैयार हैं?
          </p>
          <h3
            className="font-display text-[32px] md:text-[44px] leading-[1] text-cream"
            style={{ fontVariationSettings: '"SOFT" 80, "opsz" 144, "wght" 500' }}
          >
            Order your first box today.
          </h3>
        </div>
        <WhatsAppCTA text="Order on WhatsApp" size="lg" />
      </div>
    </section>
  )
}

export default function Products() {
  return (
    <>
      <ProductHero />
      <IngredientsDiagram />
      <NutritionCard />
      <div id="packs">
        <PackagingShowcase />
      </div>
      <ClosingBar />
    </>
  )
}
