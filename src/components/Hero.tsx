import { motion } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';

export function Hero() {
  return (
    <section id="hero" className="bg-brand-dark min-h-screen flex flex-col md:flex-row">
      {/* ── Left: text ───────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col justify-center px-8 md:px-14 lg:px-20 pt-28 pb-14 md:pt-0 md:pb-0">
        {/* Pill */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 w-fit mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-white/50 shrink-0" />
          <span className="text-white/60 text-xs font-medium">Premium textile work</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="text-4xl md:text-5xl lg:text-[3.4rem] font-extrabold text-white leading-[1.1] tracking-tight mb-5"
        >
          Bespoke sofa covers crafted for elegant homes
        </motion.h1>

        {/* Arabic subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.22 }}
          dir="rtl"
          className="font-arabic text-white/40 text-sm mb-7 text-right"
        >
          العراقي لأغطية الكنب والخامات المنزلية
        </motion.p>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.28 }}
          className="text-text-inverse-secondary text-base leading-relaxed max-w-md mb-10"
        >
          ELERAKY creates premium sofa covers and home textiles with precise measurements, refined fabric selection, and clean finishing for every living space.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.38 }}
          className="flex flex-wrap items-center gap-4 mb-14"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-white text-brand-dark rounded-full text-sm font-bold hover:bg-brand-lighter-gray transition-colors"
          >
            Book a consultation <ArrowRight size={14} />
          </a>
          <a
            href="#portfolio"
            className="text-white/50 text-sm font-medium hover:text-white/80 transition-colors"
          >
            View our work
          </a>
        </motion.div>

        {/* Floating review card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.55 }}
          className="p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm max-w-[360px]"
        >
          <div className="flex gap-0.5 mb-3">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={12} className="fill-white text-white" />
            ))}
          </div>
          <p className="text-white/75 text-sm leading-relaxed mb-3">
            "ELERAKY transformed our sofa with a perfect fit, premium fabric, and a clean elegant finish."
          </p>
          <p className="text-white/35 text-xs font-medium">— ELERAKY Client</p>
        </motion.div>
      </div>

      {/* ── Right: image ─────────────────────────────────────────────── */}
      <div className="md:w-[48%] lg:w-[50%] relative min-h-[55vw] md:min-h-screen overflow-hidden">
        <img
          src="/photos/photo10.jpeg"
          alt="ELERAKY premium sofa cover"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/50 via-transparent to-transparent hidden md:block" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 via-transparent to-transparent md:hidden" />
      </div>
    </section>
  );
}
