import { Phone } from 'lucide-react';
import { WhatsAppLink } from '@/components/WhatsAppLink';
import { business } from '@/business';

export function StickyBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-3 border-t border-white/10 bg-jet/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
      <a
        href={`tel:${business.phoneE164}`}
        className="flex items-center justify-center gap-2 rounded-xl border border-cerulean-bright bg-cerulean/15 py-3.5 font-bold text-cerulean-tint transition active:scale-95"
      >
        <Phone className="h-5 w-5" /> Call now
      </a>
      <WhatsAppLink
        label="WhatsApp"
        message="Hi! I'd like to join Iron Pulse Fitness. Please share the details."
        className="flex items-center justify-center gap-2 rounded-xl bg-neon py-3.5 font-bold text-white shadow-lg shadow-neon/25 transition active:scale-95"
      />
    </div>
  );
}
