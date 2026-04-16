import { useState } from 'react'
import { Check } from 'lucide-react'
import { useReveal } from '@/hooks/useReveal'

export default function NewsletterSignup() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const ref = useReveal()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
      setEmail('')
    }
  }

  return (
    <section ref={ref} className="reveal relative bg-turmeric text-ink overflow-hidden paper-grain">
      <div className="page-pad relative py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-8 bg-ink/40" />
              <span lang="hi" className="font-hindi text-ink text-sm">
                नमस्ते
              </span>
              <span className="text-[10px] uppercase tracking-[0.24em] text-ink/60">
                Stay in the loop
              </span>
            </div>
            <h2
              className="font-display text-[40px] md:text-[52px] lg:text-[64px] leading-[0.95] tracking-[-0.02em] text-ink"
              style={{ fontVariationSettings: '"SOFT" 80, "opsz" 144, "wght" 500' }}
            >
              10% off your <span className="italic">first box.</span>
            </h2>
            <p className="text-ink/70 text-[15px] md:text-base leading-[1.8] mt-6 max-w-md">
              Subscribe for launch news, festival packs, and the occasional recipe. No spam — we eat it too.
            </p>
          </div>

          <div className="lg:col-span-6">
            {submitted ? (
              <div className="flex items-start gap-4 bg-forest text-cream px-8 py-7 rounded-sm">
                <div className="w-10 h-10 rounded-full bg-turmeric/25 flex items-center justify-center shrink-0 mt-0.5">
                  <Check size={18} strokeWidth={1.75} className="text-turmeric" />
                </div>
                <div>
                  <p className="font-display text-xl mb-1.5">You&rsquo;re in.</p>
                  <p className="text-sm text-cream/70 leading-relaxed">
                    Check your inbox for the discount code.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <label htmlFor="newsletter-email" className="text-[10px] uppercase tracking-[0.24em] text-ink/60">
                  Email address
                </label>
                <div className="flex flex-col sm:flex-row gap-3 border-b border-ink/30 focus-within:border-ink transition-colors duration-[350ms]">
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@nice-people.in"
                    required
                    aria-label="Email address"
                    className="flex-1 bg-transparent text-ink placeholder-ink/40 py-3 text-base outline-none"
                  />
                  <button
                    type="submit"
                    className="shrink-0 self-start sm:self-auto bg-forest text-cream px-8 py-3 text-[12px] uppercase tracking-[0.2em] rounded-full transition-all duration-[350ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-forest-deep mb-2"
                  >
                    Subscribe
                  </button>
                </div>
                <p className="text-[11px] text-ink/50 mt-2">
                  Unsubscribe anytime. We&rsquo;ll never share your email.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
