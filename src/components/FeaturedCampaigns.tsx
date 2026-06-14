import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { BlurText } from './BlurText';

const BASE = '/photos/Featured%20Campaigns';

interface Campaign {
  file: string;
  title: string;
  caption: string;
  tag: string;
}

const CAMPAIGNS: Campaign[] = [
  { file: '13.webp', title: 'El Eraky',          caption: 'Everything Your Home Needs',      tag: 'Brand'     },
  { file: '16.jpg',  title: 'Carpet Collection',  caption: 'Covers That Transform Floors',    tag: 'Product'   },
  { file: '4.jpg',   title: 'Eid Is At El Eraky', caption: 'Refresh Your Home For Eid',       tag: 'Seasonal'  },
  { file: '2.jpg',   title: 'لمة رمضان',          caption: 'كنبة مريحة لكل ركن في بيتك',     tag: 'Ramadan'   },
  { file: '14.webp', title: 'Look Expensive',     caption: 'Make Your Living Room Shine',     tag: 'Lifestyle' },
  { file: '7.jpg',   title: '3 Ways to Style',    caption: 'Living Room with El Eraky',       tag: 'Editorial' },
  { file: '3.jpg',   title: 'Prayer Rug',         caption: 'سجادة صلاة مريحة',               tag: 'Product'   },
  { file: '5.jpg',   title: 'Eid Mubarak',        caption: 'Warmth & Joy For Your Home',      tag: 'Seasonal'  },
  { file: '6.jpg',   title: "Mother's Day",       caption: 'فرصة نقول شكرا بطريقة مختلفة',   tag: 'Seasonal'  },
  { file: '9.jpg',   title: 'It Happens…',        caption: 'But We Always Have A Solution',   tag: 'Creative'  },
  { file: '10.jpg',  title: 'Before / After',     caption: 'A Transformation In Minutes',     tag: 'Showcase'  },
  { file: '15.jpg',  title: 'Family Life',        caption: 'Protected Sofas, Happy Homes',    tag: 'Lifestyle' },
  { file: '8.jpg',   title: 'Rug Covers',         caption: 'The Art of Rug Covers',           tag: 'Product'   },
];

function CampaignCard({
  campaign,
  index,
  isSelected,
  onSelect,
  onOpen,
}: {
  campaign: Campaign;
  index: number;
  isSelected: boolean;
  onSelect: () => void;
  onOpen: () => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const inView = useInView(cardRef, { once: true, amount: 0.1 });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
      transition={{
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
        delay: (index % 4) * 0.07,
      }}
      className="break-inside-avoid mb-3 cursor-pointer group"
    >
      <div
        className={`relative overflow-hidden rounded-2xl transition-all duration-300 ${
          isSelected
            ? 'ring-2 ring-brand-accent shadow-[0_0_0_4px_rgba(160,82,0,0.12)]'
            : 'hover:shadow-lg'
        }`}
        onClick={() => { onSelect(); onOpen(); }}
      >
        {/* Image */}
        <img
          src={`${BASE}/${campaign.file}`}
          alt={campaign.title}
          className="w-full h-auto block object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          loading="lazy"
        />

        {/* Hover glass overlay */}
        <div
          className="absolute inset-0 flex items-end
            opacity-0 group-hover:opacity-100
            transition-opacity duration-300
            bg-gradient-to-t from-brand-primary/80 via-brand-primary/25 to-transparent
            pointer-events-none"
        >
          <div className="p-4 w-full translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
            <span className="font-mono text-brand-accent text-[9px] uppercase tracking-widest">
              {campaign.tag}
            </span>
            <p className="font-primary text-neutral-background font-bold text-[15px] leading-tight mt-0.5">
              {campaign.title}
            </p>
            <p className="font-secondary text-neutral-background/65 text-[11px] mt-0.5 leading-snug">
              {campaign.caption}
            </p>
          </div>
        </div>

        {/* Active badge */}
        {isSelected && (
          <div className="absolute top-2.5 left-2.5 rounded-full px-2.5 py-1 bg-brand-accent/95">
            <p className="font-mono text-white text-[8px] uppercase tracking-widest">
              Hero Active
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
}

interface FeaturedCampaignsProps {
  onSelectCampaign: (path: string) => void;
  selectedCampaign: string | null;
}

export function FeaturedCampaigns({
  onSelectCampaign,
  selectedCampaign,
}: FeaturedCampaignsProps) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setLightboxIdx(null), []);
  const prevImage = useCallback(() => {
    setLightboxIdx(i => (i !== null ? (i - 1 + CAMPAIGNS.length) % CAMPAIGNS.length : 0));
  }, []);
  const nextImage = useCallback(() => {
    setLightboxIdx(i => (i !== null ? (i + 1) % CAMPAIGNS.length : 0));
  }, []);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'ArrowRight') nextImage();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, closeLightbox, prevImage, nextImage]);

  return (
    <section
      id="campaigns"
      className="bg-neutral-background py-24 md:py-32 px-6 md:px-12 lg:px-16"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section header */}
        <div className="mb-12 md:flex md:items-end md:justify-between gap-10">
          <div>
            <p className="font-mono text-brand-accent text-xs uppercase tracking-widest mb-4">
              Featured Campaigns
            </p>
            <BlurText
              text="The Stories We Tell"
              className="font-primary font-bold text-4xl md:text-5xl text-brand-primary tracking-tightest leading-none"
            />
          </div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="font-secondary text-brand-primary/50 text-sm leading-relaxed max-w-xs mt-4 md:mt-0 md:text-right shrink-0"
          >
            Click any campaign to update the hero rug texture above — each image is a living preview.
          </motion.p>
        </div>

        {/* Masonry grid */}
        <div className="columns-1 sm:columns-2 lg:columns-4 gap-3">
          {CAMPAIGNS.map((campaign, i) => {
            const path = `${BASE}/${campaign.file}`;
            return (
              <CampaignCard
                key={campaign.file}
                campaign={campaign}
                index={i}
                isSelected={selectedCampaign === path}
                onSelect={() => onSelectCampaign(path)}
                onOpen={() => setLightboxIdx(i)}
              />
            );
          })}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-primary/92 backdrop-blur-md"
            onClick={closeLightbox}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-w-xl w-full mx-6 md:mx-16"
              onClick={e => e.stopPropagation()}
            >
              <img
                src={`${BASE}/${CAMPAIGNS[lightboxIdx].file}`}
                alt={CAMPAIGNS[lightboxIdx].title}
                className="w-full h-auto rounded-2xl object-contain max-h-[82vh]"
              />

              {/* Caption */}
              <div className="absolute bottom-0 left-0 right-0 rounded-b-2xl px-5 py-4 bg-gradient-to-t from-brand-primary/85 to-transparent pointer-events-none">
                <p className="font-mono text-brand-accent text-[10px] uppercase tracking-widest">
                  {CAMPAIGNS[lightboxIdx].tag}
                </p>
                <p className="font-primary text-neutral-background font-bold text-lg leading-tight">
                  {CAMPAIGNS[lightboxIdx].title}
                </p>
              </div>

              {/* Close */}
              <button
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="absolute -top-4 -right-4 w-9 h-9 rounded-full bg-neutral-background/10 border border-neutral-background/20 flex items-center justify-center text-neutral-background hover:bg-brand-accent transition-colors"
              >
                <X size={14} />
              </button>

              {/* Prev */}
              <button
                onClick={e => { e.stopPropagation(); prevImage(); }}
                aria-label="Previous image"
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 w-9 h-9 rounded-full bg-neutral-background/10 border border-neutral-background/15 flex items-center justify-center text-neutral-background hover:bg-brand-accent transition-colors"
              >
                <ChevronLeft size={16} />
              </button>

              {/* Next */}
              <button
                onClick={e => { e.stopPropagation(); nextImage(); }}
                aria-label="Next image"
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 w-9 h-9 rounded-full bg-neutral-background/10 border border-neutral-background/15 flex items-center justify-center text-neutral-background hover:bg-brand-accent transition-colors"
              >
                <ChevronRight size={16} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
