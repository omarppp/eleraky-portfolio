const NAV_LINKS = [
  { label: 'Story',     href: '#about' },
  { label: 'Offerings', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'FAQ',       href: '#faq' },
  { label: 'Contact',   href: '#contact' },
];

export function Footer() {
  return (
    <footer className="bg-brand-dark border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-14">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-12">
          <div>
            <p className="text-white text-2xl font-extrabold tracking-tight mb-2">ELERAKY.</p>
            <p className="text-white/40 text-sm">Premium sofa covers and bespoke home textiles.</p>
          </div>
          <nav className="flex flex-wrap gap-6 md:gap-8">
            {NAV_LINKS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="text-white/45 text-sm font-medium hover:text-white transition-colors"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/25 text-xs">© 2025 ELERAKY. All rights reserved.</p>
          <p dir="rtl" className="font-arabic text-white/20 text-xs">
            جميع الحقوق محفوظة — العراقي
          </p>
        </div>
      </div>
    </footer>
  );
}
