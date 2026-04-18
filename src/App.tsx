import { useEffect, useState } from 'react';
import FuelPriceBanner from './components/FuelPriceBanner';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import About from './components/About';
import Services from './components/Services';
import Stations from './components/Stations';
import Community from './components/Community';
import Contact from './components/Contact';
import Footer from './components/Footer';
import VisualEditor from './components/VisualEditor';
import { SiteContent, defaultSiteContent, loadSiteContent, saveSiteContent } from './content/siteContent';

export default function App() {
  const [content, setContent] = useState<SiteContent>(() => loadSiteContent());

  useEffect(() => {
    saveSiteContent(content);
  }, [content]);

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 antialiased transition-colors dark:bg-gray-950 dark:text-gray-100">
      <FuelPriceBanner
        headOfficeAddress={content.contact.address}
        dieselPrice={content.banner.dieselPrice}
        superPrice={content.banner.superPrice}
      />
      <Navbar />
      <Hero content={content.hero} />
      <Stats stats={content.stats} />
      <About content={content.about} />
      <Services content={content.services} />
      <Stations />
      <Community content={content.community} />
      <Contact content={content.contact} />
      <Footer social={content.social} />
      <VisualEditor
        content={content}
        onChange={setContent}
        onReset={() => {
          setContent(defaultSiteContent);
          localStorage.removeItem('gboil-site-content-v1');
        }}
      />
    </div>
  );
}
