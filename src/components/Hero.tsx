import { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import type { SiteContent } from '../content/siteContent';
import { publicAsset } from '../lib/publicAsset';

const heroSlides = [
  publicAsset('images/gboil-1.png'),
  publicAsset('images/gboil-15.png'),
  publicAsset('images/gboil-16.png'),
  publicAsset('images/gboil-17.png'),
  publicAsset('images/gboil-18.png'),
  publicAsset('images/gboil-7.png'),
  publicAsset('images/gboil-8.png'),
];

type HeroProps = {
  content: SiteContent['hero'];
};

export default function Hero({ content }: HeroProps) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4500);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden pt-[8.5rem]"
    >
      {heroSlides.map((slide, index) => (
        <div
          key={slide}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000"
          style={{
            backgroundImage: `url('${slide}')`,
            opacity: activeSlide === index ? 1 : 0,
          }}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950/80 via-gray-900/70 to-[#0d9b6e]/40" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center font-sans">
        <div className="mb-8 flex justify-center">
          <div className="inline-flex items-center gap-2 overflow-hidden rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium leading-snug tracking-normal text-white/90 backdrop-blur-sm">
            <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-[#0d9b6e]" />
            <span className="hero-brush inline-block animate-brush-in [animation-delay:0ms]">
              {content.badge}
            </span>
          </div>
        </div>

        <h1 className="mb-6 text-5xl font-bold leading-[1.08] tracking-tight text-white md:text-7xl md:leading-[1.06]">
          <span className="block overflow-hidden">
            <span className="hero-brush block w-full animate-brush-in [animation-delay:90ms]">
              {content.titleLine1}
            </span>
          </span>
          <span className="mt-2 block overflow-hidden md:mt-2.5">
            <span className="hero-brush block w-full animate-brush-in [animation-delay:220ms]">
              <span className="font-bold text-[#0d9b6e]">{content.titleHighlight}</span>{' '}
              <span className="font-bold">{content.titleLine2}</span>
            </span>
          </span>
        </h1>

        <div className="mb-10 overflow-hidden">
          <p className="hero-brush mx-auto max-w-2xl text-lg font-normal leading-relaxed tracking-normal text-white/70 animate-brush-in [animation-delay:380ms] md:text-xl">
            {content.description}
          </p>
        </div>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#services"
            className="hero-brush inline-flex animate-brush-in [animation-delay:520ms] items-center gap-2 px-7 py-3.5 rounded-full bg-[#0d9b6e] text-white font-semibold text-sm hover:bg-[#0b8a60] transition-all hover:gap-3 shadow-lg shadow-[#0d9b6e]/30"
          >
            Our Services <ArrowRight size={16} />
          </a>
          <a
            href="#about"
            className="hero-brush inline-flex animate-brush-in [animation-delay:620ms] items-center gap-2 px-7 py-3.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold text-sm hover:bg-white/20 transition-colors"
          >
            Learn More
          </a>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 hover:text-white transition-colors animate-bounce"
      >
        <ChevronDown size={28} />
      </a>
    </section>
  );
}
