import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useState } from 'react';
import type { SiteContent } from '../content/siteContent';

type ContactProps = {
  content: SiteContent['contact'];
};

export default function Contact({ content }: ContactProps) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="bg-white py-24 dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-xl mx-auto mb-14">
          <span className="text-[#0d9b6e] text-sm font-semibold uppercase tracking-widest">Contact</span>
          <h2 className="mt-3 text-4xl font-bold leading-tight text-gray-900 dark:text-white md:text-5xl">
            {content.heading}
          </h2>
          <p className="mt-4 leading-relaxed text-gray-500 dark:text-gray-400">
            {content.description}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          <div className="space-y-6">
            {[
              { icon: Phone, label: 'Phone', value: content.phone },
              { icon: Mail, label: 'Email', value: content.email },
              { icon: MapPin, label: 'Head Office', value: content.address },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-4 rounded-2xl border border-gray-100 bg-gray-50 p-5 dark:border-gray-800 dark:bg-gray-900/80"
              >
                <div className="w-10 h-10 rounded-xl bg-[#0d9b6e]/10 flex items-center justify-center shrink-0">
                  <item.icon size={18} className="text-[#0d9b6e]" />
                </div>
                <div>
                  <p className="mb-0.5 text-xs font-medium text-gray-400 dark:text-gray-500">{item.label}</p>
                  <p className="text-sm font-medium text-gray-800 dark:text-gray-100">{item.value}</p>
                </div>
              </div>
            ))}

            <div className="p-5 rounded-2xl bg-[#0d9b6e] text-white">
              <h4 className="font-semibold mb-2">Business Hours</h4>
              <p className="text-white/80 text-sm">{content.hoursWeekdays}</p>
              <p className="text-white/80 text-sm">{content.hoursSaturday}</p>
              <p className="text-white/80 text-sm">{content.hoursStations}</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {sent ? (
              <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-[#0d9b6e]/20 bg-[#0d9b6e]/5 p-8 text-center dark:border-[#0d9b6e]/30 dark:bg-[#0d9b6e]/10">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#0d9b6e]/10">
                  <Send size={24} className="text-[#0d9b6e]" />
                </div>
                <h3 className="mb-2 text-xl font-bold text-gray-900 dark:text-white">Message Sent!</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">We'll get back to you within 24 hours.</p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-6 text-sm text-[#0d9b6e] font-medium hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-gray-400">Full Name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="John Mensah"
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 transition placeholder:text-gray-300 focus:border-[#0d9b6e] focus:outline-none focus:ring-2 focus:ring-[#0d9b6e]/10 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 dark:placeholder:text-gray-600"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-gray-400">Email Address</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="john@example.com"
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 transition placeholder:text-gray-300 focus:border-[#0d9b6e] focus:outline-none focus:ring-2 focus:ring-[#0d9b6e]/10 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 dark:placeholder:text-gray-600"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-gray-400">Message</label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="How can we help you?"
                    className="w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 transition placeholder:text-gray-300 focus:border-[#0d9b6e] focus:outline-none focus:ring-2 focus:ring-[#0d9b6e]/10 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 dark:placeholder:text-gray-600"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#0d9b6e] text-white font-semibold text-sm hover:bg-[#0b8a60] transition-colors flex items-center justify-center gap-2"
                >
                  Send Message <Send size={15} />
                </button>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
