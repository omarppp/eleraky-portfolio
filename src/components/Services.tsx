import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const SERVICES = [
  {
    n: '01',
    title: 'Custom Sofa Covers',
    desc: 'Tailored sofa covers made to fit your exact measurements with clean lines and a polished finish.',
  },
  {
    n: '02',
    title: 'Premium Fabric Selection',
    desc: 'Choose from refined fabrics, textures, and colors selected to match your home style.',
  },
  {
    n: '03',
    title: 'Measurement Service',
    desc: 'Precise measurements ensure every cover sits naturally and looks professionally fitted.',
  },
  {
    n: '04',
    title: 'Textile Finishing',
    desc: 'Detailed stitching, clean edges, and careful finishing create a premium final result.',
  },
  {
    n: '05',
    title: 'Home Styling Support',
    desc: 'We help you choose colors and textures that complement your furniture and interior mood.',
  },
  {
    n: '06',
    title: 'Delivery & Fitting',
    desc: 'A smooth process from order confirmation to final fitting and delivery.',
  },
];

export function Services() {
  const [open, setOpen] = useState<number>(0);

  return (
    <section id="services" className="bg-brand-lighter-gray">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-24 md:py-32">
        {/* Header */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-xs font-semibold text-text-secondary mb-8">
              Offerings
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-text-primary tracking-tight leading-[1.1]">
              Core capabilities
            </h2>
          </div>
          <div className="flex items-end">
            <p className="text-text-secondary text-base leading-relaxed">
              Discover tailored textile solutions designed to refresh your sofa and elevate your living space.
            </p>
          </div>
        </div>

        {/* Accordion */}
        <div className="border-t border-border-default">
          {SERVICES.map((s, i) => (
            <div key={s.n} className="border-b border-border-default">
              <button
                onClick={() => setOpen(open === i ? -1 : i)}
                className="w-full flex items-center justify-between py-6 text-left group"
              >
                <div className="flex items-center gap-6">
                  <span className="text-xs font-semibold text-text-secondary w-8 shrink-0">{s.n}</span>
                  <span className="text-lg font-bold text-text-primary group-hover:text-text-secondary transition-colors">
                    {s.title}
                  </span>
                </div>
                <span className="text-text-secondary shrink-0 ml-4">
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
                    <p className="pl-14 pb-6 text-text-secondary text-base leading-relaxed">
                      {s.desc}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
