import { ArrowUpRight } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import { PRICING, getWhatsAppURL } from '@/utils/constants'
import { useReveal } from '@/hooks/useReveal'
import boxImg from '@/assets/images/Box.webp'
import cylinderImg from '@/assets/images/Cylinder.webp'
import sealImg from '@/assets/images/Seal.webp'

const PACKAGING = [
  {
    key: 'giftBox',
    image: boxImg,
    serial: '01',
    kicker: 'For gifting',
    description:
      'A hand-finished box built for celebrations, house-warmings, and the relatives who notice every detail.',
  },
  {
    key: 'canister',
    image: cylinderImg,
    serial: '02',
    kicker: 'For the pantry',
    description:
      'A reusable tin that keeps every laddu soft for weeks. Slide it on the counter, reach for it between meetings.',
  },
  {
    key: 'pouch',
    image: sealImg,
    serial: '03',
    kicker: 'For the day bag',
    description:
      'Resealable pouch, gym-bag friendly. Six laddus to get you through the 4 pm slump.',
  },
]

function PackagingCard({ pkg }) {
  const pricing = PRICING[pkg.key]
  const ref = useReveal(0.2)

  return (
    <div
      ref={ref}
      className="reveal grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-center py-16 md:py-24 border-b border-hairline last:border-b-0"
    >
      {/* Image */}
      <div className="md:col-span-6 order-1 md:order-none">
        <div className="relative aspect-[4/5] flex items-center justify-center">
          <div aria-hidden="true" className="absolute inset-[10%] rounded-full bg-turmeric/8 blur-3xl" />
          <img
            src={pkg.image}
            alt={`NutriBalls ${pricing.label} — ${pkg.description}`}
            className="relative w-full h-full object-contain drop-shadow-[0_24px_48px_rgba(31,58,43,0.18)]"
            loading="lazy"
          />
        </div>
      </div>

      {/* Copy */}
      <div className="md:col-span-6 order-2 md:order-none md:pl-8 lg:pl-16">
        <div className="flex items-center gap-4 mb-6">
          <span className="font-display text-turmeric-deep text-2xl md:text-3xl leading-none">
            {pkg.serial}
          </span>
          <span className="h-px flex-1 bg-hairline" />
          <span className="text-[10px] uppercase tracking-[0.24em] text-ink-muted">
            {pkg.kicker}
          </span>
        </div>

        <h3
          className="font-display text-[40px] md:text-[52px] lg:text-[60px] leading-[0.95] tracking-[-0.02em] text-ink"
          style={{ fontVariationSettings: '"SOFT" 60, "opsz" 144, "wght" 500' }}
        >
          {pricing.label}
        </h3>

        <div className="flex items-baseline gap-3 mt-6">
          <span
            className="font-display text-4xl md:text-5xl text-ink"
            style={{ fontVariationSettings: '"opsz" 144, "wght" 500' }}
          >
            ₹{pricing.price}
          </span>
          <span className="text-ink-muted line-through text-lg">₹{pricing.mrp}</span>
          <span className="text-[11px] uppercase tracking-[0.18em] text-turmeric-deep">
            Save ₹{pricing.mrp - pricing.price}
          </span>
        </div>

        <div className="flex items-center gap-6 mt-5 text-sm text-ink-muted">
          <span>
            <span className="text-ink font-medium">{pricing.pieces}</span> laddus
          </span>
          <span className="h-3 w-px bg-hairline" />
          <span>
            <span className="text-ink font-medium">{pricing.weight}</span> net
          </span>
        </div>

        <p className="text-[15px] md:text-base text-ink-muted leading-[1.8] mt-8 max-w-md">
          {pkg.description}
        </p>

        <div className="flex items-center gap-4 mt-10">
          <a
            href={getWhatsAppURL(pkg.key)}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 bg-forest text-cream rounded-full px-7 py-3.5 text-[13px] uppercase tracking-[0.18em] transition-all duration-[350ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-forest-deep"
          >
            Order this pack
            <ArrowUpRight
              size={14}
              strokeWidth={1.5}
              className="transition-transform duration-[350ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </div>
    </div>
  )
}

export default function PackagingShowcase() {
  const ref = useReveal()

  return (
    <section ref={ref} className="reveal bg-cream py-24 md:py-32 lg:py-40 paper-grain">
      <div className="page-pad">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-4 md:mb-8">
          <SectionLabel hi="तीन पैक" en="Packaging" />
          <div className="md:max-w-xl md:text-right">
            <h2
              className="font-display text-[40px] md:text-[52px] lg:text-[64px] leading-[0.95] tracking-[-0.02em] text-ink"
              style={{ fontVariationSettings: '"SOFT" 80, "opsz" 144, "wght" 500' }}
            >
              Three ways <span className="italic text-turmeric-deep">to enjoy.</span>
            </h2>
            <p className="font-display italic text-ink-muted text-lg md:text-xl mt-5 leading-relaxed">
              Same laddus. Pick the format that fits your shelf.
            </p>
          </div>
        </div>

        <div className="mt-10 md:mt-14">
          {PACKAGING.map((pkg) => (
            <PackagingCard key={pkg.key} pkg={pkg} />
          ))}
        </div>
      </div>
    </section>
  )
}
