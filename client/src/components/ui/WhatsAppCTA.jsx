import WhatsAppIcon from '@/components/ui/WhatsAppIcon'
import { Button } from '@/components/ui/button'
import { WHATSAPP_URL } from '@/utils/constants'

export default function WhatsAppCTA({ text = 'Order on WhatsApp', size = 'default', variant = 'whatsapp' }) {
  return (
    <Button variant={variant} size={size} asChild>
      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon size={16} />
        {text}
      </a>
    </Button>
  )
}
