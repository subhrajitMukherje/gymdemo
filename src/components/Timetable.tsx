import { useState } from 'react';
import { Clock, Users } from 'lucide-react';
import { WhatsAppLink } from '@/components/WhatsAppLink';
import { batches, business } from '@/business';

type SlotFilter = 'all' | 'morning' | 'evening' | 'weekend';

const filters: { id: SlotFilter; label: string }[] = [
  { id: 'all', label: 'All batches' },
  { id: 'morning', label: 'Morning' },
  { id: 'evening', label: 'Evening' },
  { id: 'weekend', label: 'Weekend' },
];

function spotStyle(spots: string): string {
  if (spots === 'Open') return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
  if (spots.toLowerCase().includes('left')) return 'bg-neon/10 text-neon border-neon/30';
  return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
}

export function Timetable() {
  const [active, setActive] = useState<SlotFilter>('all');
  const visible = active === 'all' ? batches : batches.filter((b) => b.slot === active);

  return (
    <section id="timetable" className="mx-auto max-w-6xl px-4 py-16 md:py-24">
      <p className="font-display text-2xl tracking-widest text-neon">TIMETABLE</p>
      <h2 className="mt-1 font-display text-4xl text-white md:text-5xl">Pick your batch</h2>
      <p className="mt-3 max-w-lg text-neutral-400">Small groups, a coach on the floor at every session. Switch batches anytime.</p>
      <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Filter batches by time of day">
        {filters.map((f) => (
          <button
            key={f.id}
            role="tab"
            aria-selected={active === f.id}
            onClick={() => setActive(f.id)}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition active:scale-95 ${
              active === f.id
                ? 'border-neon bg-neon text-white shadow-lg shadow-neon/25'
                : 'border-white/15 bg-jet-700 text-neutral-300 hover:border-neon/50 hover:text-white'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {visible.map((b) => (
          <div
            key={b.id}
            className="group rounded-2xl border border-white/10 bg-jet-700 p-5 transition hover:border-neon/50 hover:bg-jet-600"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-2xl tracking-wide text-white">{b.name}</h3>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-neutral-400">
                  <Clock className="h-4 w-4 text-cerulean-bright" /> {b.days} · {b.time}
                </p>
              </div>
              <span className={`shrink-0 rounded-full border px-2.5 py-1 text-xs font-semibold ${spotStyle(b.spots)}`}>
                {b.spots}
              </span>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-4">
              <span className="flex items-center gap-1.5 text-xs text-neutral-500">
                <Users className="h-3.5 w-3.5" /> Max 12 people
              </span>
              <WhatsAppLink
                label="Reserve a seat"
                message={`Hi! I'd like to reserve a seat in the ${b.name} batch (${b.days}, ${b.time}).`}
                className="flex items-center gap-2 text-sm font-semibold text-neon transition hover:text-white"
              />
            </div>
          </div>
        ))}
      </div>
      {visible.length === 0 && (
        <p className="mt-6 rounded-xl border border-white/10 bg-jet-700 p-5 text-center text-sm text-neutral-400">
          No batches in this slot right now — message us on WhatsApp and we'll add you to the waitlist.
        </p>
      )}
      <p className="mt-6 text-sm text-neutral-500">
        Not sure which batch fits you? Message us on WhatsApp and we'll help you choose. Open {business.hours[0].time.split('–')[1]?.trim() ? 'till 10 PM on weekdays' : 'daily'}.
      </p>
    </section>
  );
}
