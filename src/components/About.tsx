import { CheckCircle2 } from 'lucide-react';
import type { SiteContent } from '../content/siteContent';
import { publicAsset } from '../lib/publicAsset';

const pillars = [
  'Certified premium-grade petroleum products',
  'State-of-the-art dispensing technology',
  'Trained and professional attendants',
  'Strict safety and environmental standards',
  'Competitive and transparent pricing',
  'Community-first business approach',
];

type AboutProps = {
  content: SiteContent['about'];
};

export default function About({ content }: AboutProps) {
  return (
    <section id="about" className="bg-white py-24 dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-[#0d9b6e] text-sm font-semibold uppercase tracking-widest">Who We Are</span>
            <h2 className="mt-3 text-4xl font-bold leading-tight text-gray-900 dark:text-white md:text-5xl">
              {content.heading}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-gray-500 dark:text-gray-400">
              {content.paragraph1}
            </p>
            <p className="mt-4 leading-relaxed text-gray-500 dark:text-gray-400">
              {content.paragraph2}
            </p>

            <ul className="mt-8 grid grid-cols-1 gap-3">
              {pillars.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-[#0d9b6e] shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-600 dark:text-gray-300">{p}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <div className="rounded-3xl overflow-hidden aspect-[4/5]">
              <img
                src={publicAsset('images/gboil-1.png')}
                alt="GBOIL fuel station"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 flex items-center gap-4 rounded-2xl bg-white p-5 shadow-xl dark:border dark:border-gray-800 dark:bg-gray-900">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0d9b6e]/10">
                <div className="h-5 w-5 rounded-full bg-[#0d9b6e]" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">10+</p>
                <p className="text-xs font-medium text-gray-500 dark:text-gray-400">Years of Excellence</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
