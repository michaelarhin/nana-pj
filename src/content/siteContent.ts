export type SiteContent = {
  hero: {
    badge: string;
    titleLine1: string;
    titleHighlight: string;
    titleLine2: string;
    description: string;
  };
  stats: Array<{ value: string; label: string }>;
  about: {
    heading: string;
    paragraph1: string;
    paragraph2: string;
  };
  services: {
    heading: string;
    description: string;
  };
  community: {
    heading: string;
    description: string;
  };
  contact: {
    heading: string;
    description: string;
    phone: string;
    email: string;
    address: string;
    hoursWeekdays: string;
    hoursSaturday: string;
    hoursStations: string;
  };
  social: {
    facebook: string;
    /** Formerly Twitter — link to your X profile */
    x: string;
    instagram: string;
    linkedin: string;
  };
  /** Top banner: head office uses `contact.address`; prices shown in ticker */
  banner: {
    dieselPrice: string;
    superPrice: string;
  };
};

export const defaultSiteContent: SiteContent = {
  hero: {
    badge: "Ghana's Trusted Fuel Partner",
    titleLine1: 'Powering Ghana,',
    titleHighlight: 'One Station',
    titleLine2: 'at a Time',
    description:
      'GBOIL delivers premium petroleum products with a commitment to quality, safety, and exceptional service across every station we operate.',
  },
  stats: [
    { value: '50+', label: 'Fuel Stations' },
    { value: '10+', label: 'Years of Service' },
    { value: '1M+', label: 'Happy Customers' },
    { value: '10', label: 'Regions Covered' },
  ],
  about: {
    heading: 'Built on Trust, Driven by Quality',
    paragraph1:
      "GBOIL is one of Ghana's most trusted oil marketing companies, delivering reliable petroleum products to individuals, businesses, and industries. We combine modern infrastructure with a people-first approach.",
    paragraph2:
      'From our well-maintained forecourts to our dedicated field teams, every aspect of GBOIL is designed to provide a seamless, safe, and satisfying fueling experience.',
  },
  services: {
    heading: 'Comprehensive Energy Solutions',
    description:
      'From retail forecourts to large-scale bulk supply, GBOIL provides a complete suite of petroleum services tailored to your needs.',
  },
  community: {
    heading: 'Giving Back to Our Communities',
    description:
      'At GBOIL, we believe that business success is inseparable from community wellbeing. We actively invest in the people and regions we serve.',
  },
  contact: {
    heading: 'Get in Touch',
    description:
      "Whether you're looking to become a partner, locate a station, or simply have a question — we'd love to hear from you.",
    phone: '0302 906 709/ 055 251 6255',
    email: 'gb-oil@yahoo.com',
    address: 'Kpone, Tema, Greater Accra, Ghana',
    hoursWeekdays: 'Monday – Friday: 7am – 6pm',
    hoursSaturday: 'Saturday: 8am – 4pm',
    hoursStations: 'Stations: Open 24/7',
  },
  social: {
    facebook:
      'https://www.facebook.com/profile.php?id=61570704603096&mibextid=wwXIfr&mibextid=wwXIfr',
    x: 'https://x.com/gboilghanaltd?s=21',
    instagram: 'https://www.instagram.com/gboil.gh?igsh=MTNvYjlxNnp0YnkyYQ==',
    linkedin:
      'https://www.linkedin.com/in/gboil-ghana-ltd-2313a5404?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app',
  },
  banner: {
    dieselPrice: 'GHS 17.70/L',
    superPrice: 'GHS 13.70/L',
  },
};

const STORAGE_KEY = 'gboil-site-content-v2';

export function loadSiteContent(): SiteContent {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultSiteContent;
    const parsed = { ...defaultSiteContent, ...JSON.parse(raw) } as SiteContent;
    parsed.social = { ...defaultSiteContent.social, ...parsed.social };
    for (const key of ['facebook', 'x', 'instagram', 'linkedin'] as const) {
      if (!parsed.social[key]?.trim()) {
        parsed.social[key] = defaultSiteContent.social[key];
      }
    }
    parsed.banner = { ...defaultSiteContent.banner, ...parsed.banner };

    // Keep previously saved content, but correct the old years value.
    if (parsed.stats?.[1]?.label === 'Years of Service' && parsed.stats[1].value === '15+') {
      parsed.stats[1].value = '10+';
    }

    if (parsed.contact?.phone === '+233 303 123 456') {
      parsed.contact.phone = defaultSiteContent.contact.phone;
    }
    if (parsed.contact?.email === 'info@gboil.com.gh') {
      parsed.contact.email = defaultSiteContent.contact.email;
    }
    if (
      parsed.contact?.address === 'Heavy Industrial Area, Tema, Greater Accra Region, Ghana'
    ) {
      parsed.contact.address = defaultSiteContent.contact.address;
    }

    return parsed;
  } catch {
    return defaultSiteContent;
  }
}

