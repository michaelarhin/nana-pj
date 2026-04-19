import type { SiteContent } from '../content/siteContent';
import { publicAsset } from '../lib/publicAsset';

type CommunityProps = {
  content: SiteContent['community'];
};

export default function Community({ content }: CommunityProps) {
  return (
    <section id="community" className="bg-gray-50 py-24 dark:bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl overflow-hidden aspect-square">
                <img
                  src={publicAsset('images/gboil-15.png')}
                  alt="Community"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden aspect-square mt-8">
                <img
                  src={publicAsset('images/gboil-16.png')}
                  alt="Community"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden aspect-square -mt-8">
                <img
                  src={publicAsset('images/gboil-17.png')}
                  alt="Community"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden aspect-square">
                <img
                  src={publicAsset('images/gboil-18.png')}
                  alt="Community"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div>
            <span className="text-[#0d9b6e] text-sm font-semibold uppercase tracking-widest">Community</span>
            <h2 className="mt-3 text-4xl font-bold leading-tight text-gray-900 dark:text-white md:text-5xl">
              {content.heading}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-gray-500 dark:text-gray-400">
              {content.description}
            </p>

            <div className="mt-8 space-y-5">
              {[
                {
                  title: 'Staff Welfare & Recognition',
                  desc: 'We reward our hard-working teams with incentives, training, and gifts to acknowledge their dedication.',
                },
                {
                  title: 'Youth Employment',
                  desc: 'GBOIL creates meaningful employment opportunities for youth in every community where we operate.',
                },
                {
                  title: 'Local Partnerships',
                  desc: 'We partner with local suppliers and contractors, keeping our economic impact rooted in the communities we serve.',
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="w-1.5 rounded-full bg-[#0d9b6e] shrink-0 mt-1" style={{ height: 'auto', minHeight: '20px' }} />
                  <div>
                    <h4 className="mb-1 font-semibold text-gray-800 dark:text-gray-100">{item.title}</h4>
                    <p className="text-sm leading-relaxed text-gray-500 dark:text-gray-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
