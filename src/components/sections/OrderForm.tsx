import * as React from 'react';

interface FormState {
  status: 'idle' | 'loading' | 'success' | 'error';
  message?: string;
}

export default function OrderForm() {
  const [state, setState] = React.useState<FormState>({ status: 'idle' });

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState({ status: 'loading' });

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem('name') as HTMLInputElement).value,
      phone: (form.elements.namedItem('phone') as HTMLInputElement).value,
      pickupTime: (form.elements.namedItem('pickupTime') as HTMLInputElement).value,
      order: (form.elements.namedItem('order') as HTMLTextAreaElement).value,
      notes: (form.elements.namedItem('notes') as HTMLTextAreaElement).value,
    };

    try {
      const res = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json() as { success: boolean; message: string };

      if (json.success) {
        setState({ status: 'success', message: json.message });
        form.reset();
      } else {
        setState({ status: 'error', message: json.message });
      }
    } catch {
      setState({ status: 'error', message: 'Verbindungsfehler. Bitte ruf uns direkt an.' });
    }
  }

  const inputClass =
    'w-full bg-[#141414] border border-[#2a2a2a] text-white text-sm px-4 py-3.5 outline-none focus:border-[#FF4500] transition-colors placeholder:text-[#333] rounded-none';

  return (
    <section id="bestellen" className="py-32 px-6 md:px-12 bg-[#0a0a0a] relative overflow-hidden border-b border-[#222]">
      <div className="absolute inset-0 hex-pattern opacity-20 pointer-events-none" />

      <div className="relative max-w-2xl mx-auto">
        <div className="mb-14">
          <div className="flex items-center gap-4 mb-3">
            <span className="block w-10 h-px bg-[#FF4500]"></span>
            <span className="text-[#FF4500] text-xs font-bold tracking-[0.3em] uppercase">// Vorbestellung</span>
          </div>
          <h2
            className="text-white uppercase leading-none"
            style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(3rem, 8vw, 7rem)', lineHeight: '0.85' }}
          >
            Jetzt<br />Vorbestellen
          </h2>
          <p className="text-[#444] mt-4 text-sm leading-relaxed max-w-md">
            Füll das Formular aus — wir bereiten alles frisch für deine Abholzeit vor.
          </p>
        </div>

        {state.status === 'success' ? (
          <div className="bg-[#141414] border border-[#FF4500]/30 p-10 text-center">
            <div
              className="text-[#FF4500] mb-4"
              style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '5rem', lineHeight: '1' }}
              aria-hidden="true"
            >
              ✓
            </div>
            <h3
              className="text-[#FF4500] uppercase tracking-wider mb-2"
              style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '2rem' }}
            >
              Bestellung eingegangen!
            </h3>
            <p className="text-[#888] text-sm">{state.message}</p>
            <button
              onClick={() => setState({ status: 'idle' })}
              className="mt-6 text-xs text-[#444] hover:text-white transition-colors tracking-widest uppercase"
            >
              Neue Bestellung aufgeben
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-xs text-[#444] tracking-widest uppercase mb-1.5 font-bold">
                  Name *
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Dein Name"
                  className={inputClass}
                  disabled={state.status === 'loading'}
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-xs text-[#444] tracking-widest uppercase mb-1.5 font-bold">
                  Telefon *
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  placeholder="+49 ..."
                  className={inputClass}
                  disabled={state.status === 'loading'}
                />
              </div>
            </div>

            <div>
              <label htmlFor="pickupTime" className="block text-xs text-[#444] tracking-widest uppercase mb-1.5 font-bold">
                Abholzeit *
              </label>
              <input
                id="pickupTime"
                name="pickupTime"
                type="text"
                required
                placeholder="z.B. Heute 19:30 Uhr"
                className={inputClass}
                disabled={state.status === 'loading'}
              />
            </div>

            <div>
              <label htmlFor="order" className="block text-xs text-[#444] tracking-widest uppercase mb-1.5 font-bold">
                Bestellung *
              </label>
              <textarea
                id="order"
                name="order"
                required
                rows={4}
                placeholder="z.B. 2× Classic Wrap, 1× Arabi Teller, 1× Ayran ..."
                className={`${inputClass} resize-none`}
                disabled={state.status === 'loading'}
              />
            </div>

            <div>
              <label htmlFor="notes" className="block text-xs text-[#444] tracking-widest uppercase mb-1.5 font-bold">
                Anmerkungen
              </label>
              <textarea
                id="notes"
                name="notes"
                rows={2}
                placeholder="Allergien, Sonderwünsche, ..."
                className={`${inputClass} resize-none`}
                disabled={state.status === 'loading'}
              />
            </div>

            {state.status === 'error' && (
              <p className="text-red-400 text-sm bg-red-400/10 border border-red-400/20 px-4 py-3">
                {state.message}
              </p>
            )}

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
              <p className="text-[#333] text-xs leading-relaxed max-w-xs">
                Mit dem Absenden akzeptierst du unsere{' '}
                <a href="/datenschutz" className="underline hover:text-[#666] transition-colors">
                  Datenschutzerklärung
                </a>.
              </p>
              <button
                type="submit"
                disabled={state.status === 'loading'}
                className="inline-flex items-center justify-center gap-2 bg-[#FF4500] hover:bg-[#CC3700] disabled:opacity-50 disabled:cursor-not-allowed text-white disabled:pointer-events-none transition-colors whitespace-nowrap"
                style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '1.75rem', letterSpacing: '0.1em', padding: '0.875rem 2.5rem' }}
              >
                {state.status === 'loading' ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Wird gesendet...
                  </>
                ) : (
                  'Bestellung absenden →'
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
