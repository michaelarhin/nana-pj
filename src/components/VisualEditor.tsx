import { useState } from 'react';
import { Settings, X, RotateCcw } from 'lucide-react';
import { SiteContent, defaultSiteContent } from '../content/siteContent';

type VisualEditorProps = {
  content: SiteContent;
  onChange: (next: SiteContent) => void;
  onReset: () => void;
};

export default function VisualEditor({ content, onChange, onReset }: VisualEditorProps) {
  const [open, setOpen] = useState(false);

  const updateField = (path: string, value: string) => {
    const keys = path.split('.');
    const clone = structuredClone(content) as Record<string, unknown>;
    let cursor: Record<string, unknown> = clone;

    for (let i = 0; i < keys.length - 1; i += 1) {
      cursor = cursor[keys[i]] as Record<string, unknown>;
    }

    cursor[keys[keys.length - 1]] = value;
    onChange(clone as SiteContent);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-4 right-4 z-[70] inline-flex items-center gap-2 rounded-full bg-[#0d9b6e] px-4 py-3 text-white shadow-xl transition-colors hover:bg-[#0b8a60] dark:shadow-black/40"
      >
        <Settings size={18} />
        Edit Content
      </button>

      {open && (
        <div className="fixed inset-0 z-[80] bg-black/40 backdrop-blur-[2px]">
          <div className="absolute right-0 top-0 flex h-full w-full max-w-xl flex-col bg-white shadow-2xl dark:bg-gray-950 dark:shadow-black/50">
            <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4 dark:border-gray-800">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Visual Content Editor</h3>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white"
              >
                <X size={22} />
              </button>
            </div>

            <div className="space-y-6 overflow-y-auto p-5">
              <EditorField label="Hero Badge" value={content.hero.badge} onChange={(v) => updateField('hero.badge', v)} />
              <EditorField label="Hero Title Line 1" value={content.hero.titleLine1} onChange={(v) => updateField('hero.titleLine1', v)} />
              <EditorField label="Hero Highlight" value={content.hero.titleHighlight} onChange={(v) => updateField('hero.titleHighlight', v)} />
              <EditorField label="Hero Title Line 2" value={content.hero.titleLine2} onChange={(v) => updateField('hero.titleLine2', v)} />
              <EditorField
                label="Hero Description"
                value={content.hero.description}
                multiline
                onChange={(v) => updateField('hero.description', v)}
              />

              <p className="text-xs text-gray-500 dark:text-gray-400">
                The top banner shows <span className="font-medium">Head office</span> from Contact → Address below. Update prices here:
              </p>
              <EditorField
                label="Banner — Diesel price"
                value={content.banner.dieselPrice}
                onChange={(v) => updateField('banner.dieselPrice', v)}
              />
              <EditorField
                label="Banner — Super price"
                value={content.banner.superPrice}
                onChange={(v) => updateField('banner.superPrice', v)}
              />

              <EditorField label="Stat 1 Value" value={content.stats[0].value} onChange={(v) => updateField('stats.0.value', v)} />
              <EditorField label="Stat 1 Label" value={content.stats[0].label} onChange={(v) => updateField('stats.0.label', v)} />
              <EditorField label="Stat 2 Value" value={content.stats[1].value} onChange={(v) => updateField('stats.1.value', v)} />
              <EditorField label="Stat 2 Label" value={content.stats[1].label} onChange={(v) => updateField('stats.1.label', v)} />
              <EditorField label="Stat 3 Value" value={content.stats[2].value} onChange={(v) => updateField('stats.2.value', v)} />
              <EditorField label="Stat 3 Label" value={content.stats[2].label} onChange={(v) => updateField('stats.2.label', v)} />
              <EditorField label="Stat 4 Value" value={content.stats[3].value} onChange={(v) => updateField('stats.3.value', v)} />
              <EditorField label="Stat 4 Label" value={content.stats[3].label} onChange={(v) => updateField('stats.3.label', v)} />

              <EditorField label="About Heading" value={content.about.heading} onChange={(v) => updateField('about.heading', v)} />
              <EditorField
                label="About Paragraph 1"
                value={content.about.paragraph1}
                multiline
                onChange={(v) => updateField('about.paragraph1', v)}
              />
              <EditorField
                label="About Paragraph 2"
                value={content.about.paragraph2}
                multiline
                onChange={(v) => updateField('about.paragraph2', v)}
              />

              <EditorField label="Services Heading" value={content.services.heading} onChange={(v) => updateField('services.heading', v)} />
              <EditorField
                label="Services Description"
                value={content.services.description}
                multiline
                onChange={(v) => updateField('services.description', v)}
              />

              <EditorField label="Community Heading" value={content.community.heading} onChange={(v) => updateField('community.heading', v)} />
              <EditorField
                label="Community Description"
                value={content.community.description}
                multiline
                onChange={(v) => updateField('community.description', v)}
              />

              <EditorField label="Contact Heading" value={content.contact.heading} onChange={(v) => updateField('contact.heading', v)} />
              <EditorField
                label="Contact Description"
                value={content.contact.description}
                multiline
                onChange={(v) => updateField('contact.description', v)}
              />
              <EditorField label="Phone" value={content.contact.phone} onChange={(v) => updateField('contact.phone', v)} />
              <EditorField label="Email" value={content.contact.email} onChange={(v) => updateField('contact.email', v)} />
              <EditorField label="Address" value={content.contact.address} onChange={(v) => updateField('contact.address', v)} />
              <EditorField
                label="Business Hours (Weekdays)"
                value={content.contact.hoursWeekdays}
                onChange={(v) => updateField('contact.hoursWeekdays', v)}
              />
              <EditorField
                label="Business Hours (Saturday)"
                value={content.contact.hoursSaturday}
                onChange={(v) => updateField('contact.hoursSaturday', v)}
              />
              <EditorField
                label="Stations Hours"
                value={content.contact.hoursStations}
                onChange={(v) => updateField('contact.hoursStations', v)}
              />

              <p className="pt-2 text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                Social links (footer icons)
              </p>
              <p className="text-xs text-gray-400 dark:text-gray-500">
                Paste full profile URLs (include https://). Icons stay dimmed until a URL is set.
              </p>
              <EditorField label="Facebook URL" value={content.social.facebook} onChange={(v) => updateField('social.facebook', v)} />
              <EditorField label="X (Twitter) URL" value={content.social.x} onChange={(v) => updateField('social.x', v)} />
              <EditorField label="Instagram URL" value={content.social.instagram} onChange={(v) => updateField('social.instagram', v)} />
              <EditorField label="LinkedIn URL" value={content.social.linkedin} onChange={(v) => updateField('social.linkedin', v)} />
            </div>

            <div className="flex justify-between border-t border-gray-200 px-5 py-4 dark:border-gray-800">
              <button
                type="button"
                onClick={() => {
                  onChange(defaultSiteContent);
                  onReset();
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-800"
              >
                <RotateCcw size={16} />
                Reset Defaults
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="px-4 py-2 rounded-xl bg-[#0d9b6e] text-white hover:bg-[#0b8a60]"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

type EditorFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  multiline?: boolean;
};

function EditorField({ label, value, onChange, multiline = false }: EditorFieldProps) {
  const fieldClass =
    'w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 focus:border-[#0d9b6e] focus:outline-none focus:ring-2 focus:ring-[#0d9b6e]/10 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100';
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-gray-400">{label}</label>
      {multiline ? (
        <textarea value={value} onChange={(e) => onChange(e.target.value)} rows={3} className={fieldClass} />
      ) : (
        <input value={value} onChange={(e) => onChange(e.target.value)} className={fieldClass} />
      )}
    </div>
  );
}
