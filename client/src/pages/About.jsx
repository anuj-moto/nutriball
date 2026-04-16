import { Heart, Leaf, Sparkles } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import SmileUnderline from '@/components/ui/SmileUnderline'
import { useReveal } from '@/hooks/useReveal'
import comboImg from '@/assets/images/combo-products.webp'
import ladduImg from '@/assets/images/Laddu.png'

const PROMISES = [
  {
    Icon: Heart,
    hi: 'प्यार से',
    title: 'Made with love',
    description:
      'Every laddu is rolled by hand in small batches. Family recipes, careful technique, no shortcuts.',
  },
  {
    Icon: Leaf,
    hi: 'शुद्ध',
    title: 'Honest ingredients',
    description:
      'Dates, nuts, seeds. Nine things you can pronounce. No preservatives, no added sugar, ever.',
  },
  {
    Icon: Sparkles,
    hi: 'स्वाद',
    title: 'No compromise on taste',
    description:
      'Healthy doesn\'t mean boring. Rich, chewy, and sweet enough that you won\'t miss the sugar.',
  },
]

function AboutHero() {
  const ref = useReveal()
  return (
    <section ref={ref} className="reveal relative bg-cream py-24 md:py-32 lg:py-40 overflow-hidden paper-grain">
      <span
        lang="hi"
        aria-hidden="true"
        className="font-hindi absolute top-1/2 -left-[4%] -translate-y-1/2 text-[32vw] md:text-[22vw] leading-none text-turmeric/[0.07] select-none pointer-events-none"
      >
        कहानी
      </span>
      <div className="page-pad relative">
        <div className="max-w-3xl">
          <SectionLabel hi="हमारी कहानी" en="About NutriBalls" />
          <h1
            className="font-display text-[56px] md:text-[80px] lg:text-[104px] leading-[0.95] tracking-[-0.025em] text-ink mt-8"
            style={{ fontVariationSettings: '"SOFT" 80, "opsz" 144, "wght" 500' }}
          >
            Snacking that <br />
            <span className="italic text-turmeric-deep relative inline-block">
              feels right.
              <span className="absolute -bottom-3 md:-bottom-5 left-0 right-0 h-5 md:h-7 text-turmeric">
                <SmileUnderline strokeWidth={4} />
              </span>
            </span>
          </h1>
          <p className="text-[15px] md:text-base text-ink-muted leading-[1.8] mt-10 max-w-xl">
            We started NutriBalls because the snack aisle was lying to us — calling sugar-bombs
            &ldquo;healthy&rdquo; and charging a premium for it. This is our correction.
          </p>
        </div>
      </div>
    </section>
  )
}

function Story() {
  const ref = useReveal()
  return (
    <section ref={ref} className="reveal bg-cream-soft py-24 md:py-32 lg:py-40">
      <div className="page-pad">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          <div className="lg:col-span-7 order-2 lg:order-none">
            <SectionLabel hi="शुरुआत" en="How it started" />
            <div className="space-y-6 text-[15px] md:text-base text-ink-muted leading-[1.9] mt-8 max-w-xl">
              <p>
                NutriBalls was born from a simple observation: most snacking options are either
                unhealthy or tasteless. We saw corporate professionals reaching for chips,
                gym-goers struggling to find clean protein snacks, and families wanting better
                options.
              </p>
              <p>
                We took the time-honored recipe of dry fruit laddus and perfected it — keeping all
                the natural goodness while ensuring zero added sugar and maximum nutrition.
              </p>
              <p
                className="font-display italic text-ink text-xl md:text-2xl leading-[1.5] pt-6"
                style={{ fontVariationSettings: '"SOFT" 80, "opsz" 144, "wght" 500' }}
              >
                Our mission is simple: make healthy snacking the easiest choice.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 relative order-1 lg:order-none">
            <div className="relative aspect-[4/5]">
              <div aria-hidden="true" className="absolute inset-[6%] rounded-full bg-turmeric/10 blur-3xl" />
              <img
                src={comboImg}
                alt="NutriBalls packaging family"
                className="relative w-full h-full object-contain drop-shadow-[0_24px_48px_rgba(31,58,43,0.18)]"
                loading="lazy"
              />
              <div className="absolute -bottom-4 -right-4 md:-right-8 w-28 h-28 md:w-36 md:h-36 rounded-full bg-cream border border-hairline flex items-center justify-center shadow-lg">
                <img src={ladduImg} alt="" className="w-20 md:w-28" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Promises() {
  const ref = useReveal()
  return (
    <section ref={ref} className="reveal relative bg-forest text-cream overflow-hidden paper-grain">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/3 w-96 h-96 rounded-full bg-turmeric/[0.05] blur-3xl" />
      </div>

      <div className="page-pad relative py-24 md:py-32 lg:py-40">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16 md:mb-20">
          <SectionLabel hi="हमारा वादा" en="Our Promise" tone="light" />
          <h2
            className="font-display text-[40px] md:text-[52px] lg:text-[64px] leading-[0.95] tracking-[-0.02em] text-cream md:text-right md:max-w-xl"
            style={{ fontVariationSettings: '"SOFT" 80, "opsz" 144, "wght" 500' }}
          >
            Three things <span className="italic text-turmeric">we hold.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border-y border-hairline-dark">
          {PROMISES.map(({ Icon, hi, title, description }, i) => (
            <div
              key={title}
              className={`px-8 py-12 md:py-14 ${
                i < PROMISES.length - 1 ? 'md:border-r md:border-hairline-dark border-b md:border-b-0 border-hairline-dark' : ''
              }`}
            >
              <div className="flex items-center gap-3 mb-8">
                <Icon size={22} strokeWidth={1.25} className="text-turmeric" />
                <span lang="hi" className="font-hindi text-turmeric text-sm">
                  {hi}
                </span>
              </div>
              <h3
                className="font-display text-[28px] md:text-[32px] leading-[1] text-cream mb-5"
                style={{ fontVariationSettings: '"SOFT" 60, "opsz" 144, "wght" 500' }}
              >
                {title}
              </h3>
              <p className="text-[14px] text-cream/70 leading-[1.8]">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Vision() {
  const ref = useReveal()
  return (
    <section ref={ref} className="reveal bg-cream py-24 md:py-32 lg:py-40">
      <div className="page-pad">
        <div className="max-w-4xl mx-auto text-center">
          <SectionLabel hi="हमारा स्वप्न" en="Our vision" align="center" />
          <blockquote
            className="font-display text-[36px] md:text-[52px] lg:text-[64px] leading-[1.05] tracking-[-0.02em] text-ink mt-10"
            style={{ fontVariationSettings: '"SOFT" 80, "opsz" 144, "wght" 500' }}
          >
            A world where choosing a{' '}
            <span className="italic text-turmeric-deep">healthy snack</span> is as easy and
            satisfying as reaching for junk food.
          </blockquote>
          <div className="flex items-center justify-center gap-4 mt-12">
            <span className="h-px w-16 bg-hairline" />
            <p className="text-[11px] uppercase tracking-[0.24em] text-ink-muted">
              NutriBalls is just the beginning
            </p>
            <span className="h-px w-16 bg-hairline" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default function About() {
  return (
    <>
      <AboutHero />
      <Story />
      <Promises />
      <Vision />
    </>
  )
}
