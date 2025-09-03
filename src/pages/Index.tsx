import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import TrustSignals from '@/components/TrustSignals';
import ServicesPreview from '@/components/ServicesPreview';
import CaseStudy from '@/components/CaseStudy';
import Process from '@/components/Process';
import CtaSection from '@/components/CtaSection';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <TrustSignals />
        <ServicesPreview />
        <CaseStudy />
        <Process />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
