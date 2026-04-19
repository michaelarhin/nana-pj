import type { LucideIcon } from 'lucide-react';
import { Facebook, Instagram, Linkedin } from 'lucide-react';
import type { SiteContent } from '../content/siteContent';
import { publicAsset } from '../lib/publicAsset';

function XLogo({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const linkClass =
  'w-9 h-9 rounded-xl bg-white/5 hover:bg-[#0d9b6e] flex items-center justify-center transition-colors';
const inactiveClass = 'w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center opacity-40 cursor-not-allowed';

type FooterProps = {
  social: SiteContent['social'];
};

export default function Footer({ social }: FooterProps) {
  const year = new Date().getFullYear();

  const items: Array<{
    key: keyof SiteContent['social'];
    Icon: LucideIcon | null;
    label: string;
  }> = [
    { key: 'facebook', Icon: Facebook, label: 'Facebook' },
    { key: 'x', Icon: null, label: 'X' },
    { key: 'instagram', Icon: Instagram, label: 'Instagram' },
    { key: 'linkedin', Icon: Linkedin, label: 'LinkedIn' },
  ];

  return (
    <footer className="bg-gray-950 pt-16 pb-8 text-white dark:border-t dark:border-white/5 dark:bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 pb-12 border-b border-white/10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <img src={publicAsset('images/logo.png')} alt="GBOIL logo" className="w-14 h-14 object-contain" />
              <span className="font-bold text-xl tracking-tight">GBOIL</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Delivering premium petroleum products across Ghana with a commitment to quality, safety, and community growth.
            </p>
            <div className="flex gap-3 mt-6">
              {items.map(({ key, Icon, label }) => {
                const url = social[key].trim();
                if (url) {
                  return (
                    <a
                      key={key}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                      aria-label={label}
                      title={label}
                    >
                      {Icon ? <Icon size={15} /> : <XLogo size={15} />}
                    </a>
                  );
                }
                return (
                  <span key={key} className={inactiveClass} title={`Add ${label} URL in Edit Content`} aria-label={`${label} (no link set)`}>
                    {Icon ? <Icon size={15} /> : <XLogo size={15} />}
                  </span>
                );
              })}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'About Us', 'Services', 'Our Stations', 'Community', 'Contact'].map((l) => (
                <li key={l}>
                  <a href="#" className="text-gray-400 text-sm hover:text-[#0d9b6e] transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-5">Products</h4>
            <ul className="space-y-3">
              {['Premium Petrol', 'Diesel', 'Lubricants', 'Engine Oils', 'Additives', 'Bulk Fuel'].map((p) => (
                <li key={p}>
                  <a href="#" className="text-gray-400 text-sm hover:text-[#0d9b6e] transition-colors">
                    {p}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {year} GBOIL Limited. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service'].map((t) => (
              <a key={t} href="#" className="text-gray-500 text-sm hover:text-[#0d9b6e] transition-colors">
                {t}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
