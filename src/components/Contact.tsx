import { motion } from 'framer-motion';
import { MapPin, Mail, Phone, Clock } from 'lucide-react';

const CARDS = [
  {
    Icon: MapPin,
    label: 'Visit Us',
    value: 'Cairo, Egypt',
    href: undefined,
  },
  {
    Icon: Mail,
    label: 'Email Us',
    value: 'info@elerakystore.com',
    href: 'mailto:info@elerakystore.com',
  },
  {
    Icon: Phone,
    label: 'Call Us',
    value: '+20 106 793 6504',
    href: 'tel:+201067936504',
  },
  {
    Icon: Clock,
    label: 'Store Hours',
    value: 'Daily: 11:00 AM — 7:00 PM',
    href: undefined,
  },
];

export function Contact() {
  return (
    <section id="contact" className="bg-brand-dark">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-24 md:py-32">
        {/* Heading block */}
        <div className="mb-14 md:mb-20 max-w-2xl">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1] mb-4">
            Transform Your Living Space
          </h2>
          <p dir="rtl" className="font-arabic text-white/40 text-lg mb-7 text-right">
            جدّد شكل بيتك مع خامات تليق به
          </p>
          <p className="text-text-inverse-secondary text-base leading-relaxed mb-4">
            From custom measurements to final delivery, ELERAKY helps you choose the right fabric and finish for a refined home look.
          </p>
          <p dir="rtl" className="font-arabic text-white/35 text-sm leading-relaxed text-right">
            من اختيار الخامة إلى التسليم النهائي، نهتم بكل تفصيلة ليظهر منزلك بشكل أنيق ومريح.
          </p>
        </div>

        {/* Info cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {CARDS.map(({ Icon, label, value, href }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.09 }}
              className="p-6 rounded-2xl border border-white/10 bg-brand-gray"
            >
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center mb-4">
                <Icon size={18} className="text-white/80" />
              </div>
              <p className="text-white/40 text-[11px] font-semibold uppercase tracking-widest mb-2">
                {label}
              </p>
              {href ? (
                <a
                  href={href}
                  className="text-white text-sm font-semibold hover:text-white/70 transition-colors"
                >
                  {value}
                </a>
              ) : (
                <p className="text-white text-sm font-semibold">{value}</p>
              )}
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <a
          href="mailto:info@elerakystore.com"
          className="inline-flex items-center gap-3 px-8 py-4 bg-white text-brand-dark rounded-full text-sm font-bold hover:bg-brand-lighter-gray transition-colors"
        >
          <Mail size={15} />
          Book a consultation
        </a>
      </div>
    </section>
  );
}
