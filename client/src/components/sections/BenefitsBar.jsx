import { Leaf, XCircle, Wheat, Shield, Zap } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import { useReveal } from '@/hooks/useReveal'

const BENEFITS = [
  { Icon: Leaf, label: '100% Vegan', sub: 'Plant based' },
  { Icon: XCircle, label: '0% Added Sugar', sub: 'Date sweetened' },
  { Icon: Wheat, label: 'Gluten Free', sub: 'Kind on gut' },
  { Icon: Shield, label: 'No Preservatives', sub: 'All natural' },
  { Icon: Zap, label: 'Power Packed', sub: '13g protein' },
]

export default function BenefitsBar() {
  const ref = useReveal()
  return (
    <section ref={ref} className="reveal bg-cream py-20 md:py-24 border-y border-hairline-soft">
      <div className="page-pad">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-14">
          <SectionLabel hi="क्यों" en="Why NutriBalls" />
          <p className="font-display italic text-ink-muted text-lg md:text-xl max-w-md leading-relaxed">
            Five reasons this is the snack you&rsquo;ll keep coming back to.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 divide-x divide-hairline border-y border-hairline">
          {BENEFITS.map(({ Icon, label, sub }, i) => (
            <div
              key={label}
              className={`flex flex-col items-center text-center gap-2.5 py-8 md:py-10 px-4 ${
                i === 4 ? 'col-span-2 md:col-span-1' : ''
              }`}
            >
              <Icon size={22} strokeWidth={1.25} className="text-turmeric-deep" />
              <p className="text-[12px] md:text-[13px] uppercase tracking-[0.18em] text-ink mt-2">
                {label}
              </p>
              <p className="text-[11px] text-ink-muted">{sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
