import { Check, Zap } from 'lucide-react';
import { WhatsAppLink } from '@/components/WhatsAppLink';
import { plans } from '@/business';

export function Fees() {
  return (
    <section id="fees" className="bg-jet-800 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <p className="font-display text-2xl tracking-widest text-neon">MEMBERSHIP</p>
        <h2 className="mt-1 font-display text-4xl text-white md:text-5xl">Simple fee cards</h2>
        <p className="mt-3 max-w-lg text-neutral-400">No joining fee. No hidden charges. Cancel anytime.</p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {plans.map((p) => (
            <div
              key={p.id}
              className={`relative flex flex-col rounded-2xl border p-6 transition ${
                p.popular
                  ? 'border-neon bg-gradient-to-b from-neon/10 to-jet-700 shadow-xl shadow-neon/10'
                  : 'border-white/10 bg-jet-700 hover:border-white/25'
              }`}
            >
              {p.popular && (
                <span className="absolute -top-3 left-6 flex items-center gap-1 rounded-full bg-neon px-3 py-1 text-xs font-bold text-white">
                  <Zap className="h-3 w-3" fill="currentColor" /> Most popular
                </span>
              )}
              <h3 className="font-display text-2xl tracking-wide text-white">{p.name}</h3>
              <p className="mt-2">
                <span className="font-display text-4xl text-white">{p.price}</span>
                <span className="text-sm text-neutral-400"> {p.per}</span>
              </p>
              <ul className="mt-5 flex-1 space-y-2.5 text-sm text-neutral-300">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-cerulean-bright" />
                    {f}
                  </li>
                ))}
              </ul>
              <WhatsAppLink
                label={`Join on WhatsApp`}
                message={`Hi! I want to join the ${p.name} plan (₹${p.price.replace('₹', '')}${p.per}).`}
                className={`mt-6 flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition active:scale-95 ${
                  p.popular
                    ? 'bg-neon text-white shadow-lg shadow-neon/25 hover:bg-neon-dark'
                    : 'border border-neon/60 text-neon hover:bg-neon hover:text-white'
                }`}
              />
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-neutral-500">
          Students get 15% off with a valid ID — message us to claim it.
        </p>
      </div>
    </section>
  );
}
