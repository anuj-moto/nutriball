import SectionLabel from '@/components/ui/SectionLabel'
import { INGREDIENTS_BILINGUAL } from '@/utils/constants'
import { useReveal } from '@/hooks/useReveal'
import ladduImg from '@/assets/images/Laddu.png'

export default function IngredientsDiagram() {
  const ref = useReveal()

  // Split ingredients across left/right columns for the desktop diagram.
  const leftCol = INGREDIENTS_BILINGUAL.slice(0, Math.ceil(INGREDIENTS_BILINGUAL.length / 2))
  const rightCol = INGREDIENTS_BILINGUAL.slice(Math.ceil(INGREDIENTS_BILINGUAL.length / 2))

  return (
    <section ref={ref} className="reveal bg-cream py-24 md:py-32 lg:py-40">
      <div className="page-pad">
        <div className="flex flex-col items-center text-center gap-8 mb-16 md:mb-20">
          <SectionLabel hi="सामग्री" en="Ingredients" align="center" />
          <h2
            className="font-display text-[40px] md:text-[52px] lg:text-[64px] leading-[0.95] tracking-[-0.02em] text-ink max-w-3xl"
            style={{ fontVariationSettings: '"SOFT" 80, "opsz" 144, "wght" 500' }}
          >
            Nine honest things. <br />
            <span className="italic text-turmeric-deep">Nothing else.</span>
          </h2>
          <p className="font-display italic text-ink-muted text-lg md:text-xl max-w-xl leading-relaxed">
            Every laddu is rolled from these nine. No colours, no flavours, no preservatives.
          </p>
        </div>

        {/* Desktop: annotated diagram */}
        <div className="hidden lg:grid grid-cols-12 gap-10 items-center">
          {/* Left labels */}
          <ul className="col-span-3 flex flex-col gap-10 text-right">
            {leftCol.map((ing) => (
              <li key={ing.en} className="group">
                <p className="text-[14px] text-ink tracking-wide uppercase">{ing.en}</p>
                <p
                  lang="hi"
                  className="font-hindi text-turmeric-deep text-[13px] mt-1"
                >
                  {ing.hi}
                </p>
              </li>
            ))}
          </ul>

          {/* Center: laddu */}
          <div className="col-span-6 relative flex justify-center">
            <div className="relative w-full max-w-[520px] aspect-square">
              <div aria-hidden="true" className="absolute inset-[8%] rounded-full bg-turmeric/10 blur-3xl" />
              <div aria-hidden="true" className="absolute inset-[12%] rounded-full border border-turmeric/20" />
              <div aria-hidden="true" className="absolute inset-[22%] rounded-full border border-turmeric/15" />
              <img
                src={ladduImg}
                alt="NutriBalls laddu with each ingredient highlighted"
                className="relative w-full h-full object-contain drop-shadow-[0_24px_48px_rgba(31,58,43,0.18)]"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right labels */}
          <ul className="col-span-3 flex flex-col gap-10 text-left">
            {rightCol.map((ing) => (
              <li key={ing.en} className="group">
                <p className="text-[14px] text-ink tracking-wide uppercase">{ing.en}</p>
                <p
                  lang="hi"
                  className="font-hindi text-turmeric-deep text-[13px] mt-1"
                >
                  {ing.hi}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* Mobile/tablet: image + grid list */}
        <div className="lg:hidden flex flex-col items-center gap-14">
          <div className="relative w-full max-w-[380px] aspect-square">
            <div aria-hidden="true" className="absolute inset-[8%] rounded-full bg-turmeric/10 blur-3xl" />
            <div aria-hidden="true" className="absolute inset-[14%] rounded-full border border-turmeric/20" />
            <img
              src={ladduImg}
              alt="NutriBalls laddu"
              className="relative w-full h-full object-contain drop-shadow-[0_24px_48px_rgba(31,58,43,0.18)]"
              loading="lazy"
            />
          </div>

          <ul className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-6 w-full max-w-2xl">
            {INGREDIENTS_BILINGUAL.map((ing) => (
              <li key={ing.en} className="border-t border-hairline pt-4">
                <p className="text-[13px] text-ink tracking-wide uppercase">{ing.en}</p>
                <p lang="hi" className="font-hindi text-turmeric-deep text-[12px] mt-1">
                  {ing.hi}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <p className="text-center text-ink-muted/80 text-[13px] mt-16 md:mt-20 max-w-md mx-auto leading-relaxed">
          100% plant-based. Naturally sweetened with dates. No artificial colours, flavours, or
          preservatives — ever.
        </p>
      </div>
    </section>
  )
}
