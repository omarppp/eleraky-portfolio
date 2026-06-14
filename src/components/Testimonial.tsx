import { motion } from 'framer-motion';

export function Testimonial() {
  return (
    <section className="bg-brand-primary py-20 md:py-28 px-6 md:px-12 lg:px-16 overflow-hidden">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">

        {/* Left: quote */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-mono text-brand-accent text-xs uppercase tracking-widest mb-6">
            — Customer Words
          </p>
          <blockquote className="font-arabic text-2xl md:text-3xl text-neutral-background leading-relaxed mb-6 font-semibold">
            "العراقي غيّر شكل أنتريهاتنا بالكامل — الخامات فاخرة والتفصيل دقيق جداً."
          </blockquote>
          <p className="font-secondary text-neutral-background/60 text-sm leading-relaxed mb-8 max-w-sm">
            "Eleraky completely transformed our living room. The fabric quality is outstanding
            and the tailoring is precise — every seam is exactly where it should be."
          </p>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-brand-secondary flex items-center justify-center">
              <span className="font-primary font-bold text-brand-primary text-sm">S</span>
            </div>
            <div>
              <p className="font-secondary font-semibold text-neutral-background text-sm">Sara Mohamed</p>
              <p className="font-arabic text-neutral-background/50 text-xs">القاهرة، مصر</p>
            </div>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-neutral-background/10">
            {[
              { n: '14+', label: 'Years', ar: 'سنة خبرة' },
              { n: '2K+', label: 'Projects', ar: 'مشروع منجز' },
              { n: '100%', label: 'Custom', ar: 'تفصيل حسب الطلب' },
            ].map(s => (
              <div key={s.n}>
                <p className="font-primary font-bold text-neutral-background text-3xl">{s.n}</p>
                <p className="font-secondary text-neutral-background/50 text-xs">{s.label}</p>
                <p className="font-arabic text-neutral-background/40 text-[10px]">{s.ar}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right: image collage */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          className="relative"
        >
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-project overflow-hidden" style={{ aspectRatio: '3/4' }}>
              <img
                src="/photos/p25.jpg"
                alt="Eleraky sofa cover showcase"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col gap-3">
              <div className="rounded-project overflow-hidden flex-1">
                <img
                  src="/photos/p26.jpg"
                  alt="Premium fabric detail"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-project overflow-hidden" style={{ height: 120 }}>
                <img
                  src="/photos/p27.jpg"
                  alt="Tailoring process"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Floating accent badge */}
          <div className="absolute -bottom-4 -left-4 liquid-glass-strong rounded-project px-4 py-3">
            <p className="font-arabic text-brand-primary font-bold text-sm">نصنع التميّز</p>
            <p className="font-secondary text-brand-primary/60 text-xs">We craft distinction</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
