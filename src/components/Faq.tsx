import { ChevronDown } from 'lucide-react';
import { WhatsAppLink } from '@/components/WhatsAppLink';
import { faqs } from '@/business';

export function Faq() {
  return (
    <section id="faq" className="bg-jet-800 py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-4">
        <p className="text-center font-display text-2xl tracking-widest text-neon">FAQ</p>
        <h2 className="mt-1 text-center font-display text-4xl text-white md:text-5xl">Quick answers</h2>
        <div className="mt-8 space-y-3">
          {faqs.map((f, i) => (
            <details
              key={f.q}
              className="group rounded-xl border border-white/10 bg-jet-700 transition open:border-neon/40"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 font-semibold text-white">
                {f.q}
                <ChevronDown className="h-5 w-5 shrink-0 text-neon transition-transform group-open:rotate-180" />
              </summary>
              <p className="border-t border-white/5 px-5 py-4 text-sm leading-relaxed text-neutral-400">{f.a}</p>
            </details>
          ))}
        </div>
        <div className="mt-8 text-center">
          <WhatsAppLink
            label="Still have a question? Ask on WhatsApp"
            message="Hi! I have a question about joining Iron Pulse Fitness."
            className="inline-flex items-center gap-2 text-sm font-semibold text-neon transition hover:text-white"
          />
        </div>
      </div>
    </section>
  );
}
