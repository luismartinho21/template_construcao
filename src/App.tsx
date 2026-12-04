import { useState } from 'react';
import { SiteDataProvider } from './context/SiteDataContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { QuoteSimulator } from './components/QuoteSimulator';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ProcessAndAbout } from './components/ProcessAndAbout';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CookieBanner, LegalModal, type LegalDocType } from './components/LegalAndCookies';
import { AdminModal } from './components/AdminModal';

export function App() {
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);
  const [forceOpenCookies, setForceOpenCookies] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);

  return (
    <SiteDataProvider>
      <div className="min-h-screen bg-[#FFFAF7] text-[#18181B]">
        <Navbar />
        <main>
          <Hero />
          <QuoteSimulator />
          <ServicesSection />
          <ProjectsSection />
          <ProcessAndAbout />
          <ContactSection />
        </main>
        <Footer
          onOpenLegal={(doc) => setLegalDoc(doc)}
          onOpenCookies={() => setForceOpenCookies(true)}
          onOpenAdmin={() => setAdminOpen(true)}
        />
        <CookieBanner
          onOpenLegal={(doc) => setLegalDoc(doc)}
          forceOpen={forceOpenCookies}
          onCloseForce={() => setForceOpenCookies(false)}
        />
        <LegalModal doc={legalDoc} onClose={() => setLegalDoc(null)} />
        <AdminModal open={adminOpen} onClose={() => setAdminOpen(false)} />
      </div>
    </SiteDataProvider>
  );
}

export default App;
