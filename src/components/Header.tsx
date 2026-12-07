import { WhatsAppLink } from '@/components/WhatsAppLink';
import { Star } from 'lucide-react';
import { business, reviewsUrl } from '@/business';

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-jet/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a href="#top" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-neon font-display text-xl text-white">
            IP
          </span>
          <span className="font-display text-xl tracking-wide text-white">
            {business.name.toUpperCase()}
          </span>
        </a>
        <nav className="hidden items-center gap-7 text-sm text-neutral-300 md:flex">
          <a href="#timetable" className="transition hover:text-neon">Timetable</a>
          <a href="#fees" className="transition hover:text-neon">Fees</a>
          <a href="#coaches" className="transition hover:text-neon">Coaches</a>
          <a href="#gallery" className="transition hover:text-neon">Gallery</a>
          <a href="#visit" className="transition hover:text-neon">Visit</a>
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={`tel:${business.phoneE164}`}
            className="hidden rounded-lg px-3 py-2 text-sm font-semibold text-neutral-300 transition hover:text-white sm:block"
          >
            {business.phoneDisplay}
          </a>
          <WhatsAppLink
            label="Join"
            message="Hi! I'd like to join Iron Pulse Fitness. Please share the details."
            className="rounded-lg bg-neon px-4 py-2 text-sm font-bold text-white shadow-lg shadow-neon/25 transition hover:bg-neon-dark active:scale-95"
          />
        </div>
      </div>
      <div className="border-t border-white/5 px-4 py-1.5 text-center text-xs text-neutral-400">
        <a
          href={reviewsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 transition hover:text-white"
        >
          <span className="flex items-center gap-0.5 text-amber-400">
            {[0, 1, 2, 3, 4].map((i) => (
              <Star key={i} className="h-3.5 w-3.5" fill={i < Math.round(business.rating.value) ? 'currentColor' : 'none'} />
            ))}
          </span>
          <strong className="text-white">{business.rating.value.toFixed(1)}</strong>
          on Google · {business.rating.count} reviews
        </a>
      </div>
    </header>
  );
}
