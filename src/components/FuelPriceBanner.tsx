import { MapPin } from 'lucide-react';

type FuelPriceBannerProps = {
  headOfficeAddress: string;
  dieselPrice: string;
  superPrice: string;
};

export default function FuelPriceBanner({ headOfficeAddress, dieselPrice, superPrice }: FuelPriceBannerProps) {
  const segment = (
    <>
      <span className="whitespace-nowrap font-semibold text-white">Diesel</span>
      <span className="whitespace-nowrap text-white/85">{dieselPrice}</span>
      <span className="text-white/40" aria-hidden>
        ·
      </span>
      <span className="whitespace-nowrap font-semibold text-white">Super</span>
      <span className="whitespace-nowrap text-white/85">{superPrice}</span>
      <span className="text-white/40" aria-hidden>
        ·
      </span>
    </>
  );

  return (
    <div
      className="fixed left-0 right-0 top-0 z-[55] h-10 border-b border-[#0d9b6e]/40 bg-gray-950 text-white dark:border-[#0d9b6e]/50 dark:bg-black"
      role="region"
      aria-label="Head office location and current pump prices"
    >
      <div className="mx-auto flex h-full max-w-7xl items-center gap-2 px-3 sm:gap-4 md:px-6">
        <div className="flex min-w-0 max-w-[38%] shrink-0 items-center gap-1 sm:max-w-[45%] sm:gap-1.5 md:max-w-xs">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#5ee9b5]" aria-hidden />
          <p className="truncate text-[10px] leading-tight text-white/90 sm:text-xs">
            <span className="font-semibold text-white">Head office</span>
            <span className="text-white/45"> — </span>
            <span>{headOfficeAddress}</span>
          </p>
        </div>

        {/* Reduced motion: no scroll, prices centered in strip */}
        <div className="hidden min-w-0 flex-1 items-center justify-center gap-3 text-[10px] motion-reduce:flex sm:text-xs">
          <span className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-0.5">{segment}</span>
        </div>

        {/* Right-to-left marquee */}
        <div className="min-w-0 flex-1 overflow-hidden motion-reduce:hidden" aria-hidden>
          <div className="fuel-marquee-track flex w-max animate-marquee">
            <div className="flex items-center gap-2.5 px-4 text-[10px] sm:gap-3 sm:px-6 sm:text-xs">{segment}</div>
            <div className="flex items-center gap-2.5 px-4 text-[10px] sm:gap-3 sm:px-6 sm:text-xs">{segment}</div>
          </div>
        </div>
      </div>

      <p className="sr-only">
        Head office: {headOfficeAddress}. Current prices: Diesel {dieselPrice}, Super {superPrice}.
      </p>
    </div>
  );
}
