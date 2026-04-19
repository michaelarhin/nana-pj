import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { publicAsset } from '../lib/publicAsset';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Our Stations', href: '#stations' },
    { label: 'Community', href: '#community' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed left-0 right-0 top-10 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-gray-200/80 bg-white/95 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-gray-950/95 dark:shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#home" className="flex items-center gap-2">
          <img src={publicAsset('images/logo.png')} alt="GBOIL logo" className="w-14 h-14 md:w-16 md:h-16 object-contain" />
          <span
            className={`text-xl font-bold tracking-tight transition-colors ${
              scrolled ? 'text-gray-900 dark:text-white' : 'text-white'
            }`}
          >
            GBOIL
          </span>
        </a>

        <nav className="hidden items-center gap-6 md:flex md:gap-8">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className={`text-sm font-medium transition-colors hover:text-[#0d9b6e] ${
                scrolled ? 'text-gray-600 dark:text-gray-200' : 'text-white/90'
              }`}
            >
              {l.label}
            </a>
          ))}
          <ThemeToggle variant={scrolled ? 'onLight' : 'onDark'} />
          <a
            href="#contact"
            className="ml-1 rounded-full bg-[#0d9b6e] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0b8a60] md:ml-2"
          >
            Get in Touch
          </a>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle variant={scrolled ? 'onLight' : 'onDark'} />
          <button
            type="button"
            className={`transition-colors ${scrolled ? 'text-gray-800 dark:text-gray-100' : 'text-white'}`}
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-gray-100 bg-white px-6 pb-6 pt-2 dark:border-gray-800 dark:bg-gray-950 md:hidden">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block border-b border-gray-50 py-3 text-sm font-medium text-gray-700 last:border-0 hover:text-[#0d9b6e] dark:border-gray-800 dark:text-gray-200"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-4 block rounded-full bg-[#0d9b6e] px-5 py-2.5 text-center text-sm font-semibold text-white"
          >
            Get in Touch
          </a>
        </div>
      )}
    </header>
  );
}
