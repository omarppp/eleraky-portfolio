import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Story',     href: '#about' },
  { label: 'Offerings', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'FAQ',       href: '#faq' },
  { label: 'Contact',   href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white border-b border-border-default' : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
          <a
            href="#hero"
            className={`text-xl font-extrabold tracking-tight transition-colors ${
              scrolled ? 'text-text-primary' : 'text-text-inverse'
            }`}
          >
            ELERAKY.
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className={`text-sm font-medium transition-colors hover:opacity-60 ${
                  scrolled ? 'text-text-primary' : 'text-text-inverse'
                }`}
              >
                {label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className={`hidden md:inline-flex items-center px-5 py-2.5 rounded-full text-sm font-bold transition-all ${
              scrolled
                ? 'bg-brand-dark text-white hover:bg-brand-gray'
                : 'bg-white text-brand-dark hover:bg-brand-lighter-gray'
            }`}
          >
            Book a consultation
          </a>

          <button
            className={`md:hidden p-1 ${scrolled ? 'text-text-primary' : 'text-text-inverse'}`}
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-[100] bg-brand-dark flex flex-col p-8">
          <div className="flex items-center justify-between mb-14">
            <span className="text-white text-xl font-extrabold tracking-tight">ELERAKY.</span>
            <button onClick={() => setMobileOpen(false)} className="text-white/70 hover:text-white" aria-label="Close menu">
              <X size={24} />
            </button>
          </div>
          <nav className="flex flex-col gap-5 flex-1">
            {NAV_LINKS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="text-white/70 text-4xl font-extrabold hover:text-white transition-colors tracking-tight"
                onClick={() => setMobileOpen(false)}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="mt-auto pt-8 border-t border-white/10">
            <a
              href="#contact"
              className="inline-flex items-center px-6 py-3.5 bg-white text-brand-dark rounded-full text-sm font-bold"
              onClick={() => setMobileOpen(false)}
            >
              Book a consultation
            </a>
          </div>
        </div>
      )}
    </>
  );
}
