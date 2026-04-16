import SectionLabel from '@/components/ui/SectionLabel'
import { NUTRITION_FACTS } from '@/utils/constants'
import { useReveal } from '@/hooks/useReveal'

const ROWS = [
  { key: 'energy', label: 'Energy', sub: 'kcal', value: NUTRITION_FACTS.energy },
  { key: 'protein', label: 'Protein', sub: 'grams', value: NUTRITION_FACTS.protein, highlight: true },
  { key: 'fat', label: 'Fat', sub: 'grams', value: NUTRITION_FACTS.fat },
  { key: 'carbs', label: 'Carbohydrates', sub: 'grams', value: NUTRITION_FACTS.carbs },
  { key: 'fiber', label: 'Fiber', sub: 'grams', value: NUTRITION_FACTS.fiber, highlight: true },
  { key: 'addedSugar', label: 'Added Sugar', sub: 'grams', value: NUTRITION_FACTS.addedSugar, hero: true },
]

export default function NutritionCard() {
  const ref = useReveal()

  return (
    <section ref={ref} className="reveal bg-cream-soft py-24 md:py-32 lg:py-40">
      <div className="page-pad">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Intro */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <SectionLabel hi="पोषण" en="Nutrition Facts" />
            <h2
              className="font-display text-[40px] md:text-[56px] lg:text-[64px] leading-[0.95] tracking-[-0.02em] text-ink mt-6"
              style={{ fontVariationSettings: '"SOFT" 80, "opsz" 144, "wght" 500' }}
            >
              The numbers. <br />
              <span className="italic text-turmeric-deep">All of them.</span>
            </h2>
            <p className="text-ink-muted text-[15px] md:text-base leading-[1.8] mt-8 max-w-md">
              Every laddu is weighed, counted, and accounted for. What follows is the complete
              nutritional profile per 100 grams.
            </p>
            <div className="mt-10 flex items-center gap-4 text-[11px] uppercase tracking-[0.24em] text-ink-muted">
              <span className="h-px w-8 bg-hairline" />
              Per 100g serving
            </div>
          </div>

          {/* Table */}
          <div className="lg:col-span-7">
            <div className="bg-cream border border-hairline">
              <div className="flex items-center justify-between px-6 md:px-8 py-5 border-b border-hairline">
                <span className="text-[11px] uppercase tracking-[0.24em] text-ink-muted">
                  Nutrient
                </span>
                <span className="text-[11px] uppercase tracking-[0.24em] text-ink-muted">
                  Amount
                </span>
              </div>
              <ul>
                {ROWS.map((row) => (
                  <li
                    key={row.key}
                    className={`flex items-baseline justify-between gap-6 px-6 md:px-8 py-6 md:py-7 border-b border-hairline last:border-b-0 ${
                      row.hero ? 'bg-turmeric/10' : ''
                    }`}
                  >
                    <div>
                      <p className={`text-[14px] md:text-[15px] tracking-wide ${row.hero ? 'text-turmeric-deep' : 'text-ink'}`}>
                        {row.label}
                      </p>
                      <p className="text-[11px] text-ink-muted mt-1 uppercase tracking-[0.18em]">
                        {row.sub}
                      </p>
                    </div>
                    <span
                      className={`font-display leading-none ${
                        row.hero
                          ? 'text-turmeric-deep text-[36px] md:text-[44px]'
                          : 'text-ink text-[28px] md:text-[36px]'
                      }`}
                      style={{ fontVariationSettings: '"opsz" 144, "wght" 500' }}
                    >
                      {row.value}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="text-[11px] text-ink-muted mt-6 leading-relaxed">
              Values are indicative and may vary by ±5% per batch. Made in a facility that handles
              tree nuts.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
