import { ArrowUpRight, Mail, Briefcase } from 'lucide-react'
import WhatsAppIcon from '@/components/ui/WhatsAppIcon'
import ContactForm from '@/components/ui/ContactForm'
import SectionLabel from '@/components/ui/SectionLabel'
import { WHATSAPP_URL, BRAND } from '@/utils/constants'
import { useReveal } from '@/hooks/useReveal'

const CONTACTS = [
  {
    key: 'whatsapp',
    Icon: WhatsAppIcon,
    label: 'Quick Order',
    value: 'Chat on WhatsApp',
    href: WHATSAPP_URL,
    external: true,
    description: 'Message us for the fastest way to place an order or ask a question.',
  },
  {
    key: 'email',
    Icon: Mail,
    label: 'Email',
    value: BRAND.email,
    href: `mailto:${BRAND.email}`,
    description: 'We typically reply within a working day.',
  },
  {
    key: 'bulk',
    Icon: Briefcase,
    label: 'Bulk & Corporate',
    value: 'Special pricing available',
    href: `mailto:${BRAND.email}?subject=Bulk%20Order%20Enquiry`,
    description: 'Corporate gifting, events, and office pantries — we\'ll put a package together.',
  },
]

export default function Contact() {
  const ref = useReveal()

  return (
    <>
      {/* Hero */}
      <section className="relative bg-cream py-20 md:py-28 lg:py-32 overflow-hidden paper-grain">
        <span
          lang="hi"
          aria-hidden="true"
          className="font-hindi absolute top-1/2 -right-[4%] -translate-y-1/2 text-[32vw] md:text-[22vw] leading-none text-turmeric/[0.07] select-none pointer-events-none"
        >
          संपर्क
        </span>
        <div className="page-pad relative">
          <div className="max-w-3xl">
            <SectionLabel hi="संपर्क" en="Contact" />
            <h1
              className="font-display text-[56px] md:text-[80px] lg:text-[104px] leading-[0.95] tracking-[-0.025em] text-ink mt-8"
              style={{ fontVariationSettings: '"SOFT" 80, "opsz" 144, "wght" 500' }}
            >
              Get in <span className="italic text-turmeric-deep">touch.</span>
            </h1>
            <p className="text-[15px] md:text-base text-ink-muted leading-[1.8] mt-8 max-w-lg">
              Questions, bulk orders, or just want to say hello — we read every message. Pick
              whichever channel feels easiest.
            </p>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section ref={ref} className="reveal bg-cream-soft py-20 md:py-28 lg:py-32">
        <div className="page-pad">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            {/* Left: contact methods */}
            <div className="lg:col-span-5">
              <SectionLabel hi="माध्यम" en="Channels" />
              <ul className="mt-10 border-t border-hairline">
                {CONTACTS.map(({ key, Icon, label, value, href, external, description }) => (
                  <li key={key} className="border-b border-hairline">
                    <a
                      href={href}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noopener noreferrer' : undefined}
                      className="group flex items-start gap-5 py-7 md:py-8 transition-colors hover:bg-cream/50 -mx-2 px-2 rounded-sm"
                    >
                      <div className="w-11 h-11 rounded-full bg-turmeric/15 text-turmeric-deep flex items-center justify-center shrink-0 mt-1">
                        <Icon size={18} strokeWidth={1.5} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[11px] uppercase tracking-[0.2em] text-ink-muted">
                          {label}
                        </p>
                        <p
                          className="font-display text-ink text-xl md:text-2xl mt-2 leading-tight"
                          style={{ fontVariationSettings: '"SOFT" 60, "opsz" 144, "wght" 500' }}
                        >
                          {value}
                        </p>
                        <p className="text-[13px] text-ink-muted mt-2 leading-[1.7]">
                          {description}
                        </p>
                      </div>
                      <ArrowUpRight
                        size={18}
                        strokeWidth={1.5}
                        className="text-ink-muted shrink-0 mt-2 transition-all duration-[350ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:text-turmeric-deep group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-14 p-7 bg-forest text-cream rounded-sm">
                <p lang="hi" className="font-hindi text-turmeric text-sm mb-3">
                  हम यहाँ हैं
                </p>
                <p
                  className="font-display text-xl leading-tight"
                  style={{ fontVariationSettings: '"SOFT" 60, "opsz" 144, "wght" 500' }}
                >
                  Weekdays, 10am – 7pm IST
                </p>
                <p className="text-[13px] text-cream/60 mt-2 leading-[1.7]">
                  Orders over WhatsApp are often answered on weekends too.
                </p>
              </div>
            </div>

            {/* Right: form */}
            <div className="lg:col-span-7">
              <div className="bg-cream border border-hairline p-8 md:p-12">
                <SectionLabel hi="संदेश" en="Send a message" />
                <h2
                  className="font-display text-[32px] md:text-[40px] leading-[1] tracking-[-0.02em] text-ink mt-6 mb-10"
                  style={{ fontVariationSettings: '"SOFT" 60, "opsz" 144, "wght" 500' }}
                >
                  Tell us what&rsquo;s on your mind.
                </h2>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
