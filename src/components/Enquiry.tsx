import { useState } from 'react';
import type { FormEvent } from 'react';
import { WhatsAppLink } from '@/components/WhatsAppLink';
import { business, batches, waLink } from '@/business';

export function Enquiry() {
  const [name, setName] = useState('');
  const [batch, setBatch] = useState(batches[0].name);
  const [goal, setGoal] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please tell us your name so we know who to ask for.');
      return;
    }
    setError('');
    const lines = [
      `Hi ${business.name}! I'd like to enquire about joining.`,
      `Name: ${name.trim()}`,
      `Preferred batch: ${batch}`,
    ];
    if (goal.trim()) lines.push(`My goal: ${goal.trim()}`);
    window.open(waLink(lines.join('\n')), '_blank', 'noopener,noreferrer');
  }

  const field =
    'w-full rounded-xl border border-white/10 bg-jet-700 px-4 py-3 text-white placeholder:text-neutral-500 outline-none transition focus:border-neon focus:ring-2 focus:ring-neon/30';

  return (
    <section id="enquiry" className="mx-auto max-w-6xl px-4 py-16 md:py-24">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <p className="font-display text-2xl tracking-widest text-neon">ENQUIRY</p>
          <h2 className="mt-1 font-display text-4xl text-white md:text-5xl">Try a class, free</h2>
          <p className="mt-3 text-neutral-400">
            Fill this in and it opens WhatsApp with your details ready to send. We usually reply within
            an hour during gym hours.
          </p>
        </div>
        <form onSubmit={handleSubmit} noValidate className="rounded-2xl border border-white/10 bg-jet-700 p-6">
          <label className="block text-sm font-semibold text-neutral-300" htmlFor="enq-name">
            Your name
          </label>
          <input
            id="enq-name"
            className={`${field} mt-1.5`}
            placeholder="e.g. Ananya"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <label className="mt-4 block text-sm font-semibold text-neutral-300" htmlFor="enq-batch">
            Preferred batch
          </label>
          <select id="enq-batch" className={`${field} mt-1.5`} value={batch} onChange={(e) => setBatch(e.target.value)}>
            {batches.map((b) => (
              <option key={b.id} value={b.name}>
                {b.name} · {b.time}
              </option>
            ))}
          </select>
          <label className="mt-4 block text-sm font-semibold text-neutral-300" htmlFor="enq-goal">
            Your goal <span className="font-normal text-neutral-500">(optional)</span>
          </label>
          <textarea
            id="enq-goal"
            rows={3}
            className={`${field} mt-1.5 resize-none`}
            placeholder="e.g. Lose 5 kg, build strength for a trek…"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
          />
          {error && (
            <p role="alert" className="mt-3 rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-400">
              {error}
            </p>
          )}
          <button
            type="submit"
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-neon px-5 py-4 font-bold text-white shadow-lg shadow-neon/25 transition hover:bg-neon-dark active:scale-95"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.8 14.02c-.24.68-1.42 1.31-1.95 1.35-.53.05-1.03.24-3.48-.72-2.95-1.16-4.79-4.22-4.94-4.42-.14-.2-1.17-1.56-1.17-2.98 0-1.42.74-2.12 1-2.41.27-.29.58-.36.78-.36h.56c.18 0 .42-.07.66.5.24.58.83 2.02.9 2.17.07.14.12.31.02.5-.1.2-.19.32-.38.53-.19.2-.31.34-.44.53-.15.19-.3.36-.14.65.15.29.68 1.12 1.45 1.81 1 .89 1.83 1.17 2.12 1.31.29.15.46.12.63-.07.17-.2.72-.84.92-1.13.19-.29.39-.24.65-.14.27.09 1.69.8 1.98.94.29.15.48.22.55.34.07.13.07.74-.17 1.42Z" />
            </svg>
            Send on WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
}
