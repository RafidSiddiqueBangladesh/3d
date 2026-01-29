import { Navigation } from '@/components/Navigation';
import { HeroSection } from '@/components/HeroSection';
import { ProductsSection } from '@/components/ProductsSection';
import { CraftsmanshipSection } from '@/components/CraftsmanshipSection';
import { AboutSection } from '@/components/AboutSection';
import { Footer } from '@/components/Footer';

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <ProductsSection />
      <CraftsmanshipSection />
      <AboutSection />
      <Footer />
    </main>
  );
};

export default Index;
