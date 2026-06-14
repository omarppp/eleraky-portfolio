const PHOTOS = [
  '/photos/p11.jpg',
  '/photos/p12.jpg',
  '/photos/p13.jpg',
  '/photos/p14.jpg',
  '/photos/p15.jpg',
  '/photos/p16.jpg',
  '/photos/p17.jpg',
  '/photos/p18.jpg',
  '/photos/p19.jpg',
  '/photos/p20.jpg',
  '/photos/p21.jpg',
  '/photos/p23.jpg',
];

const DOUBLED = [...PHOTOS, ...PHOTOS];

export function ImageMarquee() {
  return (
    <div className="bg-brand-dark overflow-hidden py-5">
      <div className="marquee-track">
        {DOUBLED.map((src, i) => (
          <div
            key={i}
            className="shrink-0 overflow-hidden rounded-xl mx-2"
            style={{ width: 240, height: 180 }}
          >
            <img src={src} alt="" className="w-full h-full object-cover" loading="lazy" />
          </div>
        ))}
      </div>
    </div>
  );
}
