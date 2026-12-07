import { Clock, MapPin, Navigation } from 'lucide-react';
import { business, directionsUrl, mapsEmbedUrl, reviewsUrl } from '@/business';

export function Location() {
  return (
    <section id="visit" className="mx-auto max-w-6xl px-4 py-16 md:py-24">
      <p className="font-display text-2xl tracking-widest text-neon">FIND US</p>
      <h2 className="mt-1 font-display text-4xl text-white md:text-5xl">Visit the gym</h2>
      <div className="mt-8 grid gap-6 lg:grid-cols-5">
        <div className="overflow-hidden rounded-2xl border border-white/10 lg:col-span-3">
          <iframe
            src={mapsEmbedUrl}
            title={`Map showing ${business.name}`}
            className="h-72 w-full border-0 sm:h-96 lg:h-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
        <div className="flex flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-jet-700 p-6 lg:col-span-2">
          <div>
            <h3 className="flex items-center gap-2 font-display text-2xl tracking-wide text-white">
              <MapPin className="h-5 w-5 text-neon" /> Address
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-300">{business.address}</p>
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-cerulean px-5 py-3 text-sm font-bold text-white transition hover:bg-cerulean-bright active:scale-95"
            >
              <Navigation className="h-4 w-4" /> Get directions
            </a>
          </div>
          <div>
            <h3 className="flex items-center gap-2 font-display text-2xl tracking-wide text-white">
              <Clock className="h-5 w-5 text-neon" /> Opening hours
            </h3>
            <ul className="mt-2 space-y-1.5 text-sm">
              {business.hours.map((h) => (
                <li key={h.days} className="flex justify-between gap-4 border-b border-white/5 pb-1.5 text-neutral-300">
                  <span>{h.days}</span>
                  <span className="font-medium text-white">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
          <a
            href={reviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-neutral-500 underline-offset-2 transition hover:text-white hover:underline"
          >
            Read our {business.rating.count} reviews on Google ({business.rating.value.toFixed(1)} rating)
          </a>
        </div>
      </div>
    </section>
  );
}
