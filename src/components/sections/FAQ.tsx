import * as React from 'react';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/Accordion';
import { faqItems } from '@/data/menu';

export default function FAQ() {
  return (
    <section id="faq" className="py-32 px-6 md:px-12 bg-[#0d0d0d] border-b border-[#222]">
      <div className="max-w-3xl mx-auto">
        <div className="mb-14">
          <div className="flex items-center gap-4 mb-3">
            <span className="block w-10 h-px bg-[#FF4500]"></span>
            <span className="text-[#FF4500] text-xs font-bold tracking-[0.3em] uppercase">// Support</span>
          </div>
          <h2
            className="text-white uppercase leading-none"
            style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(3rem, 8vw, 7rem)', lineHeight: '0.85' }}
          >
            Häufige<br />Fragen
          </h2>
          <p className="text-[#444] mt-4 text-sm leading-relaxed max-w-md">
            Noch nicht sicher? Hier sind die Antworten auf die häufigsten Fragen.
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full border-t border-[#2a2a2a] divide-y divide-[#2a2a2a]">
          {faqItems.map((item, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="border-0 py-1">
              <AccordionTrigger
                className="py-6 text-left text-white hover:text-[#FF4500] transition-colors no-underline hover:no-underline"
                style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(1.25rem, 2.5vw, 1.75rem)', letterSpacing: '0.03em' }}
              >
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-[#888] text-sm leading-relaxed pb-6 max-w-xl">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-[#222]">
          <div>
            <p className="text-white font-bold text-sm">Deine Frage ist nicht dabei?</p>
            <p className="text-[#444] text-xs mt-1">Ruf an oder schreib uns — wir antworten schnell.</p>
          </div>
          <a
            href="#kontakt"
            className="inline-flex items-center gap-2 bg-[#FF4500] hover:bg-[#CC3700] text-white text-xs font-bold tracking-widest uppercase px-6 py-3 transition-colors whitespace-nowrap"
          >
            Kontakt →
          </a>
        </div>
      </div>
    </section>
  );
}
