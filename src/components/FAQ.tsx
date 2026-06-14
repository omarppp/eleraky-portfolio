import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQS = [
  {
    q: 'Do you make covers based on custom measurements?',
    a: 'Yes. Every sofa cover is tailored according to the actual measurements of your sofa.',
  },
  {
    q: 'Can I choose the fabric?',
    a: 'Yes. We help you choose from available fabrics, colors, and textures based on your home style.',
  },
  {
    q: 'How long does the process take?',
    a: 'Timing depends on the design and quantity, but we confirm the expected delivery date before starting.',
  },
  {
    q: 'Do you provide delivery?',
    a: 'Yes. Delivery can be arranged based on your location.',
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="bg-brand-lighter-gray">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-24 md:py-32">
        <div className="grid md:grid-cols-2 gap-16">
          {/* Left: title */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-xs font-semibold text-text-secondary mb-8">
              FAQ
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-text-primary tracking-tight leading-[1.1] md:sticky md:top-8">
              Common questions
            </h2>
          </div>

          {/* Right: accordion */}
          <div className="border-t border-border-default">
            {FAQS.map((faq, i) => (
              <div key={i} className="border-b border-border-default">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between py-6 text-left group"
                >
                  <span className="text-base font-semibold text-text-primary pr-8 group-hover:text-text-secondary transition-colors">
                    {faq.q}
                  </span>
                  <span className="text-text-secondary shrink-0">
                    {open === i ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: 'easeInOut' }}
                      style={{ overflow: 'hidden' }}
                    >
                      <p className="text-text-secondary text-base leading-relaxed pb-6">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
