import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Instagram, Mail } from 'lucide-react'
import WhatsAppIcon from '@/components/ui/WhatsAppIcon'
import SmileUnderline from '@/components/ui/SmileUnderline'
import { BRAND, WHATSAPP_URL, SOCIAL_LINKS, LOCALIZED } from '@/utils/constants'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail('')
    }
  }

  return (
    <footer className="bg-forest text-cream relative overflow-hidden paper-grain">
      {/* Top ornament: oversized wordmark */}
      <div className="page-pad pt-20 md:pt-28 pb-10 md:pb-16 border-b border-hairline-dark">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div className="relative inline-block">
            <p lang="hi" className="font-hindi text-turmeric/80 text-sm mb-3 tracking-wide">
              {LOCALIZED.footerTagline}
            </p>
            <h2 className="font-display text-[40px] md:text-[56px] lg:text-[72px] leading-[0.95] text-cream tracking-tight" style={{ fontVariationSettings: '"SOFT" 100, "opsz" 144, "wght" 500' }}>
              {BRAND.name}
              <span className="italic text-turmeric">.</span>
            </h2>
            <div className="absolute -bottom-3 left-0 w-48 text-turmeric">
              <SmileUnderline strokeWidth={3} />
            </div>
          </div>
          <p className="text-cream/50 text-sm max-w-[260px] leading-relaxed md:text-right">
            {BRAND.tagline} — handcrafted in small batches, shipped across India.
          </p>
        </div>
      </div>

      <div className="page-pad py-16 md:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          {/* Brand */}
          <div>
            <p className="text-[10px] uppercase tracking-[0.24em] text-cream/40 mb-5">About</p>
            <p className="text-cream/70 text-sm leading-[1.8] mb-5">
              Plant-based dry-fruit laddus with zero added sugar. Made with love in small batches.
            </p>
            <p className="text-cream/30 text-[11px] leading-relaxed">
              FSSAI Lic: {BRAND.fssai}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <p className="text-[10px] uppercase tracking-[0.24em] text-cream/40 mb-5">Navigate</p>
            <ul className="space-y-3">
              {[
                { to: '/', label: 'Home' },
                { to: '/about', label: 'About' },
                { to: '/products', label: 'Products' },
                { to: '/contact', label: 'Contact' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-sm text-cream/70 hover:text-turmeric transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <p className="text-[10px] uppercase tracking-[0.24em] text-cream/40 mb-5">Customer Care</p>
            <ul className="space-y-3">
              <li>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-cream/70 hover:text-turmeric transition-colors">
                  <WhatsAppIcon size={14} /> WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${BRAND.email}`} className="inline-flex items-center gap-2 text-sm text-cream/70 hover:text-turmeric transition-colors">
                  <Mail size={14} strokeWidth={1.5} /> {BRAND.email}
                </a>
              </li>
              <li>
                <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-cream/70 hover:text-turmeric transition-colors">
                  <Instagram size={14} strokeWidth={1.5} /> Instagram
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <p className="text-[10px] uppercase tracking-[0.24em] text-cream/40 mb-5">Newsletter</p>
            {subscribed ? (
              <p className="text-sm text-turmeric leading-relaxed">Thanks — watch your inbox for 10% off.</p>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-3">
                <p className="text-cream/60 text-xs leading-relaxed mb-3">
                  10% off your first order when you subscribe.
                </p>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your email"
                  required
                  aria-label="Email address"
                  className="w-full px-4 py-2.5 text-sm bg-forest-deep border border-hairline-dark rounded-full outline-none text-cream placeholder:text-cream/30 focus:border-turmeric transition-colors"
                />
                <button
                  type="submit"
                  className="w-full px-4 py-2.5 text-[11px] uppercase tracking-[0.2em] bg-turmeric text-ink rounded-full hover:bg-turmeric-deep transition-all hover:-translate-y-0.5 cursor-pointer"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Payment */}
        <div className="flex flex-wrap items-center gap-3 mt-14 mb-8">
          <span className="text-cream/40 text-[11px] uppercase tracking-[0.2em] mr-2">We accept</span>
          {['UPI', 'GPay', 'PhonePe', 'Paytm'].map((method) => (
            <span
              key={method}
              className="text-[11px] text-cream/60 border border-hairline-dark px-3 py-1 rounded-full"
            >
              {method}
            </span>
          ))}
        </div>

        <div className="h-px bg-hairline-dark mb-8" />
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-cream/40 text-xs">&copy; {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
          <p className="text-cream/50 text-xs">
            {LOCALIZED.madeWithLove}{' '}
            <span lang="hi" className="font-hindi text-turmeric">· {LOCALIZED.footerTagline}</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
