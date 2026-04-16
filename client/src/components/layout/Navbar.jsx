import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetTrigger, SheetContent, SheetClose } from '@/components/ui/sheet'
import WhatsAppIcon from '@/components/ui/WhatsAppIcon'
import { WHATSAPP_URL, BRAND } from '@/utils/constants'

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/products', label: 'Products' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`sticky top-0 left-0 right-0 z-50 transition-all duration-[350ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${
        scrolled ? 'bg-cream/95 backdrop-blur-md border-b border-hairline shadow-[0_1px_0_rgba(0,0,0,0.02)]' : 'bg-cream border-b border-transparent'
      }`}
    >
      <div className="page-pad flex items-center justify-between h-[68px]">
        {/* Wordmark */}
        <Link to="/" className="group flex items-baseline gap-2">
          <span className="font-display italic text-[26px] md:text-[28px] text-forest leading-none" style={{ fontVariationSettings: '"SOFT" 100, "opsz" 96, "wght" 600' }}>
            {BRAND.name}
          </span>
          <span lang="hi" className="font-hindi text-[11px] text-turmeric-deep hidden sm:inline">लड्डू</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-9">
          {NAV_LINKS.map(({ to, label }) => {
            const active = location.pathname === to
            return (
              <Link
                key={to}
                to={to}
                className={`relative text-[12px] uppercase tracking-[0.2em] transition-colors duration-200 py-1 ${
                  active ? 'text-forest' : 'text-ink-muted hover:text-forest'
                }`}
              >
                {label}
                {active && (
                  <span className="absolute -bottom-0.5 left-0 right-0 h-[2px] bg-turmeric rounded-full" />
                )}
              </Link>
            )
          })}
          <Button variant="primary" size="sm" asChild>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={14} />
              Order
            </a>
          </Button>
        </div>

        {/* Mobile */}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden text-forest">
              <Menu size={22} strokeWidth={1.5} />
            </Button>
          </SheetTrigger>
          <SheetContent title="Navigation">
            <nav className="flex flex-col gap-7 mt-10">
              {NAV_LINKS.map(({ to, label }) => (
                <SheetClose asChild key={to}>
                  <Link
                    to={to}
                    className={`font-display text-2xl ${
                      location.pathname === to ? 'text-forest' : 'text-ink-muted'
                    }`}
                  >
                    {label}
                  </Link>
                </SheetClose>
              ))}
              <Button variant="primary" size="sm" asChild className="mt-6 w-full">
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon size={14} />
                  Order on WhatsApp
                </a>
              </Button>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  )
}
