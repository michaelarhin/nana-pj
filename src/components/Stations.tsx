import { MapPin } from 'lucide-react';
import { publicAsset } from '../lib/publicAsset';

const stations = [
  {
    name: 'Tema',
    location: 'Greater Accra Region',
    services: ['Petrol', 'Diesel', 'Lubricants'],
    img: 'images/gboil-6.png',
  },
  {
    name: 'Kpone',
    location: 'Greater Accra Region',
    services: ['Petrol', 'Diesel', 'Fleet Cards'],
    img: 'images/gboil-9.png',
  },
  {
    name: 'Bolgatanga',
    location: 'Upper East Region',
    services: ['Petrol', 'Diesel', 'Car Wash'],
    img: 'images/gboil-10.png',
  },
  {
    name: 'Volta',
    location: 'Volta Region',
    services: ['Petrol', 'Diesel', 'Lubricants'],
    img: 'images/gboil-11.png',
  },
];

export default function Stations() {
  return (
    <section id="stations" className="bg-white py-24 dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
          <div>
            <span className="text-[#0d9b6e] text-sm font-semibold uppercase tracking-widest">Our Network</span>
            <h2 className="mt-3 text-4xl font-bold leading-tight text-gray-900 dark:text-white md:text-5xl">
              Find a Station<br />Near You
            </h2>
          </div>
          <p className="max-w-md leading-relaxed text-gray-500 dark:text-gray-400 md:text-right">
            With stations spread across Ghana, a GBOIL forecourt is never far away. Each location is staffed, well-equipped, and open to serve you.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {stations.map((s) => (
            <div
              key={s.name}
              className="group overflow-hidden rounded-2xl border border-gray-100 transition-shadow duration-300 hover:shadow-xl dark:border-gray-800 dark:hover:shadow-black/40"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={publicAsset(s.img)}
                  alt={s.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="bg-white p-6 dark:bg-gray-950">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{s.name}</h3>
                <div className="mb-4 mt-1.5 flex items-center gap-1.5">
                  <MapPin size={13} className="text-[#0d9b6e]" />
                  <span className="text-sm text-gray-400 dark:text-gray-500">{s.location}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {s.services.map((sv) => (
                    <span
                      key={sv}
                      className="px-3 py-1 rounded-full bg-[#0d9b6e]/8 text-[#0d9b6e] text-xs font-medium"
                      style={{ backgroundColor: 'rgba(13,155,110,0.08)' }}
                    >
                      {sv}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border-2 border-[#0d9b6e] px-7 py-3.5 text-sm font-semibold text-[#0d9b6e] transition-all hover:bg-[#0d9b6e] hover:text-white dark:hover:text-white"
          >
            View All Stations
          </a>
        </div>
      </div>
    </section>
  );
}
