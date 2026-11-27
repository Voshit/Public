import { useState } from 'react';
import { AboutAndWhySection } from './components/AboutAndWhySection';
import { ConsultationSection } from './components/ConsultationSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProcessAndExperienceSection } from './components/ProcessAndExperienceSection';
import { ServiceModal } from './components/ServiceModal';
import { ServicesSection } from './components/ServicesSection';
import type { ServiceDetail } from './data/siteContent';

export function App() {
  const [selectedService, setSelectedService] = useState<ServiceDetail | null>(null);
  const [preselectedCategory, setPreselectedCategory] = useState('');

  const handleRequestFromModal = (serviceTitle: string) => {
    setPreselectedCategory(serviceTitle);
    setSelectedService(null);
    const el = document.getElementById('consultation');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="ambient-canvas min-h-screen text-[#131e2b]">
      <Navbar />
      <main>
        <HeroSection />
        <AboutAndWhySection />
        <ServicesSection onSelectService={setSelectedService} />
        <ProcessAndExperienceSection />
        <FaqSection />
        <ConsultationSection preselectedCategory={preselectedCategory} />
      </main>
      <Footer />

      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onRequestConsultation={handleRequestFromModal}
      />
    </div>
  );
}

export default App;
