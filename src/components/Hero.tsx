import { Star } from 'lucide-react';
import { WhatsAppLink } from '@/components/WhatsAppLink';
import { business, reviewsUrl } from '@/business';

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.pexels.com/photos/6389516/pexels-photo-6389516.jpeg?auto=compress&cs=tinysrgb&w=1600')",
        }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-jet/80 via-jet/85 to-jet" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-4 py-20 text-center md:py-28">
        <div className="mx-auto mb-5 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold text-neutral-200 backdrop-blur">
          <span className="flex items-center gap-0.5 text-amber-400">
            {[0, 1, 2, 3, 4].map((i) => (
              <Star key={i} className="h-3.5 w-3.5" fill={i < Math.round(business.rating.value) ? 'currentColor' : 'none'} />
            ))}
          </span>
          {business.rating.value.toFixed(1)} rating · {business.rating.count} Google reviews
        </div>
        <h1 className="font-display text-5xl leading-[1.05] tracking-wide text-white sm:text-6xl md:text-7xl">
          {business.name.toUpperCase()}
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-neutral-300 md:text-xl">{business.tagline}</p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <WhatsAppLink
            label="Book a free trial class"
            message="Hi! I'd like to book a FREE trial class at Iron Pulse Fitness."
            className="flex items-center justify-center gap-2 rounded-xl bg-neon px-7 py-4 text-base font-bold text-white shadow-xl shadow-neon/30 transition hover:bg-neon-dark active:scale-95"
          />
          <a
            href="#timetable"
            className="rounded-xl border border-white/20 px-7 py-4 text-base font-semibold text-white transition hover:border-neon hover:text-neon active:scale-95"
          >
            See timetable
          </a>
        </div>
      </div>
    </section>
  );
}
