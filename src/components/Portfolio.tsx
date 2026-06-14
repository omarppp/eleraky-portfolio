import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';

const BASE = '/photos/Featured%20Campaigns';

interface Card {
  img: string;
  n: string;
  title: string;
  desc: string;
  tags: string[];
  quote: string;
  author: string;
}

const CARDS: Card[] = [
  {
    img: `${BASE}/2.jpg`,
    n: '01',
    title: 'Classic beige sofa cover',
    desc: 'A timeless beige cover tailored for a clean, calm living room look with soft fabric and precise fitting.',
    tags: ['Sofa Cover', 'Custom Fit'],
    quote: 'The fit was perfect, and the fabric completely changed the feel of the room.',
    author: 'ELERAKY Client',
  },
  {
    img: `${BASE}/7.jpg`,
    n: '02',
    title: 'Premium textile finish',
    desc: 'A refined textile project focused on fabric texture, stitching quality, and a polished final appearance.',
    tags: ['Premium Fabric', 'Clean Finish'],
    quote: 'The finishing was excellent and the material felt much better than expected.',
    author: 'Home Client',
  },
  {
    img: `${BASE}/13.webp`,
    n: '03',
    title: 'Full living room refresh',
    desc: 'A complete sofa-cover transformation designed to bring harmony, comfort, and a renewed look to the space.',
    tags: ['Living Room', 'Home Styling'],
    quote: 'The sofa looks brand new. The service was professional from measurement to delivery.',
    author: 'Residential Client',
  },
];

const N = CARDS.length;

function StackCard({
  card,
  index,
  scrollYProgress,
}: {
  card: Card;
  index: number;
  scrollYProgress: MotionValue<number>;
}) {
  const seg = 1 / N;
  const start = index * seg;
  const enterEnd = start + seg * 0.28;
  const scaleStart = (index + 1) * seg - seg * 0.38;
  const end = (index + 1) * seg;

  const y = useTransform(
    scrollYProgress,
    [start, enterEnd],
    ['100%', '0%'],
  );
  const scale = useTransform(scrollYProgress, [scaleStart, end], [1, 0.94]);
  const opacity = useTransform(scrollYProgress, [scaleStart, end], [1, 0.65]);

  return (
    <motion.div
      style={{ y, scale, opacity, zIndex: index + 1 }}
      className="absolute inset-0 overflow-hidden rounded-2xl bg-brand-light-gray"
    >
      <div className="h-full flex flex-col md:flex-row">
        {/* Image */}
        <div className="md:w-[55%] h-52 md:h-full overflow-hidden shrink-0">
          <img
            src={card.img}
            alt={card.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col justify-between p-7 md:p-12 overflow-y-auto">
          <div>
            <div className="flex items-start justify-between mb-6">
              <div className="flex flex-wrap gap-2">
                {card.tags.map(t => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-full bg-brand-lighter-gray text-xs font-semibold text-text-secondary"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <span className="text-5xl font-extrabold text-text-primary/10 leading-none select-none ml-4 shrink-0">
                {card.n}
              </span>
            </div>
            <h3 className="text-2xl md:text-3xl font-extrabold text-text-primary tracking-tight leading-tight mb-4">
              {card.title}
            </h3>
            <p className="text-text-secondary text-base leading-relaxed">{card.desc}</p>
          </div>

          <div className="mt-8 pt-6 border-t border-border-default">
            <p className="text-text-primary text-sm leading-relaxed mb-2 italic">"{card.quote}"</p>
            <p className="text-text-secondary text-xs font-semibold">— {card.author}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function Portfolio() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section id="portfolio" className="bg-brand-light-gray">
      {/* Header */}
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-24 pb-16">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-lighter-gray text-xs font-semibold text-text-secondary mb-8">
          Portfolio
        </div>
        <div className="grid md:grid-cols-2 gap-10 items-end">
          <h2 className="text-4xl md:text-5xl font-extrabold text-text-primary tracking-tight leading-[1.1]">
            View our recent work
          </h2>
          <p className="text-text-secondary text-base leading-relaxed">
            Explore selected sofa cover projects, fabric details, and home textile transformations by ELERAKY.
          </p>
        </div>
      </div>

      {/* Sticky stack */}
      <div ref={sectionRef} style={{ height: `${N * 80}vh` }} className="relative">
        <div className="sticky top-0 h-screen overflow-hidden px-4 pb-4 md:px-8 md:pb-8">
          {CARDS.map((card, i) => (
            <StackCard
              key={card.n}
              card={card}
              index={i}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
