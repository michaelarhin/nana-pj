import { Fuel, Truck, ShieldCheck, Wrench, BarChart3, Leaf } from 'lucide-react';
import type { SiteContent } from '../content/siteContent';

const services = [
  {
    icon: Fuel,
    title: 'Retail Fuel Supply',
    desc: 'Premium petrol and diesel dispensed through modern pumps at all our forecourt stations nationwide.',
  },
  {
    icon: Truck,
    title: 'Bulk & Wholesale Distribution',
    desc: 'Large-scale fuel delivery for mining, agriculture, construction, and commercial fleet operations.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality Assurance',
    desc: 'Every batch of fuel undergoes rigorous testing to meet international quality and purity standards.',
  },
  {
    icon: Wrench,
    title: 'Lubricants & Additives',
    desc: 'A full range of engine oils, lubricants, and performance additives for all vehicle categories.',
  },
  {
    icon: BarChart3,
    title: 'Fleet Management',
    desc: 'Customised fuel accounts and fleet cards to help businesses track and optimise fuel consumption.',
  },
  {
    icon: Leaf,
    title: 'Eco Initiatives',
    desc: 'Committed to responsible operations with waste reduction programs and environmentally conscious practices.',
  },
];

type ServicesProps = {
  content: SiteContent['services'];
};

export default function Services({ content }: ServicesProps) {
  return (
    <section id="services" className="bg-gray-50 py-24 dark:bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[#0d9b6e] text-sm font-semibold uppercase tracking-widest">What We Offer</span>
          <h2 className="mt-3 text-4xl font-bold leading-tight text-gray-900 dark:text-white md:text-5xl">
            {content.heading}
          </h2>
          <p className="mt-4 leading-relaxed text-gray-500 dark:text-gray-400">
            {content.description}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div
              key={s.title}
              className="group rounded-2xl border border-gray-100 bg-white p-7 transition-all duration-300 hover:border-[#0d9b6e]/30 hover:shadow-lg hover:shadow-[#0d9b6e]/5 dark:border-gray-800 dark:bg-gray-950 dark:hover:border-[#0d9b6e]/40"
            >
              <div className="w-12 h-12 rounded-xl bg-[#0d9b6e]/10 flex items-center justify-center mb-5 group-hover:bg-[#0d9b6e] transition-colors">
                <s.icon size={22} className="text-[#0d9b6e] group-hover:text-white transition-colors" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">{s.title}</h3>
              <p className="text-sm leading-relaxed text-gray-500 dark:text-gray-400">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
