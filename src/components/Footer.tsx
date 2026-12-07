import { WhatsAppLink } from '@/components/WhatsAppLink';
import { business } from '@/business';

export function Footer() {
  return (
    <footer className="border-t border-white/5 pb-28 pt-12 md:pb-12">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="font-display text-2xl tracking-wide text-white">{business.name.toUpperCase()}</p>
            <p className="mt-1 text-sm text-neutral-400">{business.address}</p>
            <p className="mt-1 text-sm text-neutral-400">
              {business.phoneDisplay} · Open {business.hours[0].time} on weekdays
            </p>
          </div>
          <WhatsAppLink
            label="Join on WhatsApp"
            message="Hi! I'd like to join Iron Pulse Fitness. Please share the details."
            className="flex items-center gap-2 rounded-xl border border-neon px-5 py-3 text-sm font-bold text-neon transition hover:bg-neon hover:text-white"
          />
        </div>
        <p className="mt-8 border-t border-white/5 pt-6 text-xs text-neutral-600">
          © {new Date().getFullYear()} {business.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
