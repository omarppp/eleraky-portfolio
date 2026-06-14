import { motion } from 'framer-motion';
import { Phone, MessageCircle, MapPin, Clock, Mail } from 'lucide-react';
import { BlurText } from './BlurText';

const CONTACT = {
  email:   'info@elerakystore.com',
  phone:   '+20 106 793 6504',
  wa:      '201067936504',
  address: 'VST District, Cairo, Egypt',
  hours:   'Open daily · 11:00 AM – 7:00 PM',
};

const INFO_CARDS = [
  { Icon: MapPin,  label: 'Visit Us',    value: CONTACT.address, ar: 'حي VST، القاهرة' },
  { Icon: Mail,    label: 'Email Us',    value: CONTACT.email,   ar: 'البريد الإلكتروني' },
  { Icon: Phone,   label: 'Call Us',     value: CONTACT.phone,   ar: 'اتصل بنا' },
  { Icon: Clock,   label: 'Store Hours', value: CONTACT.hours,   ar: 'ساعات العمل' },
];

export function CTA() {
  return (
    <section id="contact" className="bg-neutral-background py-24 md:py-36 px-6 md:px-12 lg:px-16">
      <div className="max-w-5xl mx-auto">
        {/* Headings — centered */}
        <div className="text-center mb-16">
          <BlurText
            text="جاهز تختار شكل جديد لكنبك؟"
            className="font-arabic text-3xl md:text-4xl text-brand-primary font-bold leading-snug justify-center mb-4"
          />
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
            className="font-primary font-bold text-4xl md:text-6xl text-brand-primary tracking-tightest mb-6"
          >
            Ready for a New Look?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.5 }}
            className="font-secondary text-brand-primary/60 text-base md:text-lg leading-relaxed max-w-xl mx-auto"
          >
            From your first measurement to the final delivery — we handle everything.
            Visit our showroom or reach out anytime.
          </motion.p>
        </div>

        {/* Contact info grid */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.55 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
        >
          {INFO_CARDS.map(({ Icon, label, value, ar }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: 0.6 + i * 0.08 }}
              className="border border-brand-primary/10 rounded-project p-5 flex flex-col gap-3 bg-brand-secondary/15 hover:bg-brand-secondary/30 transition-colors"
            >
              <div className="w-9 h-9 rounded-xl bg-brand-primary flex items-center justify-center">
                <Icon size={15} className="text-neutral-background" />
              </div>
              <div>
                <p className="font-mono text-brand-accent text-[9px] uppercase tracking-widest mb-1">
                  {label}
                </p>
                <p className="font-secondary text-brand-primary text-sm leading-snug font-medium">
                  {value}
                </p>
                <p className="font-arabic text-brand-primary/40 text-[10px] mt-1">{ar}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.85 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href={`mailto:${CONTACT.email}`}
            className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-brand-primary text-neutral-background font-secondary font-semibold text-sm rounded-project hover:bg-brand-accent transition-colors duration-300"
          >
            <Mail size={16} />
            Email Us
            <span className="font-mono text-[10px] opacity-50 ml-1">{CONTACT.email}</span>
          </a>
          <a
            href={`https://wa.me/${CONTACT.wa}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 border border-brand-primary font-secondary font-semibold text-sm rounded-project text-brand-primary hover:bg-brand-primary hover:text-neutral-background transition-all duration-300 liquid-glass"
          >
            <MessageCircle size={16} />
            WhatsApp
            <span className="font-mono text-[10px] opacity-50">{CONTACT.phone}</span>
          </a>
        </motion.div>

        {/* Decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.9 }}
          className="mt-20 h-px bg-brand-primary/15 origin-center"
        />
      </div>
    </section>
  );
}
