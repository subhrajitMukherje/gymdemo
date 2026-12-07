import { coaches } from '@/business';

export function Coaches() {
  return (
    <section id="coaches" className="mx-auto max-w-6xl px-4 py-16 md:py-24">
      <p className="font-display text-2xl tracking-widest text-neon">OUR TEAM</p>
      <h2 className="mt-1 font-display text-4xl text-white md:text-5xl">Coaches who train with you</h2>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {coaches.map((c) => (
          <div
            key={c.name}
            className="group overflow-hidden rounded-2xl border border-white/10 bg-jet-700 transition hover:border-cerulean/50"
          >
            <div className="aspect-[4/5] overflow-hidden bg-jet-600">
              <img
                src={c.photo}
                alt={`${c.name}, ${c.role}`}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-5">
              <h3 className="font-display text-2xl tracking-wide text-white">{c.name}</h3>
              <p className="mt-0.5 text-sm font-medium text-neon">{c.role}</p>
              <p className="mt-1 text-xs text-neutral-500">{c.creds}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
