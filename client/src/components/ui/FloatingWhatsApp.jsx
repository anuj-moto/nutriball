import WhatsAppIcon from '@/components/ui/WhatsAppIcon'
import { WHATSAPP_URL } from '@/utils/constants'

export default function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-[0_4px_14px_rgba(37,211,102,0.4)] hover:shadow-[0_6px_22px_rgba(37,211,102,0.6)] hover:brightness-110 transition-all duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] animate-pulse-whatsapp cursor-pointer text-white"
      aria-label="Order on WhatsApp"
    >
      <WhatsAppIcon size={26} />
    </a>
  )
}
