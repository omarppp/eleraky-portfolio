interface Review {
  text: string;
  author: string;
  isArabic: boolean;
}

const REVIEWS: Review[] = [
  {
    text: 'الخامة ممتازة والمقاس طلع مضبوط جدًا. شكل الكنب اتغير بالكامل.',
    author: 'عميل من القاهرة',
    isArabic: true,
  },
  {
    text: 'Premium fabric, perfect fit, and a very professional finish.',
    author: 'ELERAKY Client',
    isArabic: false,
  },
  {
    text: 'تشطيب نظيف وخدمة محترمة. التجربة كلها كانت مريحة من أول المقاس لحد التسليم.',
    author: 'عميلة من القاهرة',
    isArabic: true,
  },
  {
    text: 'The sofa looks new again. Clean work and great attention to detail.',
    author: 'Home Client',
    isArabic: false,
  },
];

const DOUBLED = [...REVIEWS, ...REVIEWS];

export function Testimonials() {
  return (
    <section className="bg-brand-dark overflow-hidden py-20 md:py-28">
      {/* Header */}
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 text-xs font-medium text-white/50 mb-6">
          Client reviews
        </div>
        <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
          What clients say
        </h2>
      </div>

      {/* Marquee */}
      <div className="overflow-hidden">
        <div className="marquee-track-slow pb-2">
          {DOUBLED.map((r, i) => (
            <div
              key={i}
              className="shrink-0 w-[300px] p-6 rounded-2xl bg-brand-gray border border-white/10 mx-3"
            >
              {r.isArabic ? (
                <>
                  <p dir="rtl" className="font-arabic text-white/75 text-sm leading-relaxed mb-4">
                    "{r.text}"
                  </p>
                  <p dir="rtl" className="font-arabic text-white/35 text-xs font-medium">
                    — {r.author}
                  </p>
                </>
              ) : (
                <>
                  <p className="text-white/75 text-sm leading-relaxed mb-4">"{r.text}"</p>
                  <p className="text-white/35 text-xs font-medium">— {r.author}</p>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
