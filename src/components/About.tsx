import { motion } from 'framer-motion';

const STATS = [
  {
    n: '12',
    label: 'Years of experience',
    sub: 'Trusted textile craftsmanship for modern homes.',
  },
  {
    n: '500+',
    label: 'Finished pieces',
    sub: 'Custom sofa covers and textile projects delivered.',
  },
  {
    n: '45',
    label: 'Fabric options',
    sub: 'A curated range of colors, textures, and finishes.',
  },
  {
    n: '5.0',
    label: 'Client rating',
    sub: 'Premium service trusted by homeowners.',
  },
];

export function About() {
  return (
    <section id="about" className="bg-brand-light-gray">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-24 md:py-32">
        {/* Story block */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-20 md:mb-24">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-lighter-gray text-xs font-semibold text-text-secondary mb-8">
              Our story
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-text-primary tracking-tight leading-[1.1] mb-6">
              A decade of textile craftsmanship
            </h2>
            <p className="text-text-secondary text-base leading-relaxed mb-4">
              At ELERAKY, we specialize in giving sofas and living spaces a refined new look through premium fabrics, custom measurements, and careful finishing.
            </p>
            <p className="text-text-secondary text-base leading-relaxed">
              From fabric selection to final delivery, every detail is handled with precision and care.
            </p>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="rounded-2xl overflow-hidden aspect-[4/3]"
          >
            <img
              src="/photos/p22.jpg"
              alt="ELERAKY textile craftsmanship"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border-default rounded-2xl overflow-hidden border border-border-default">
          {STATS.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-brand-light-gray px-8 py-10"
            >
              <p className="text-5xl font-extrabold text-text-primary tracking-tight mb-2">{s.n}</p>
              <p className="text-sm font-bold text-text-primary mb-2">{s.label}</p>
              <p className="text-xs text-text-secondary leading-relaxed">{s.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
