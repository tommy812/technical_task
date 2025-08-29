import Header from '@/components/layout/Header';
import HeroSection from '@/components/sections/HeroSection';
import EnquirySection from '@/components/sections/EnquirySection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import NewsSection from '@/components/sections/NewsSection';
import Footer from '@/components/layout/Footer';

export default function Home() {
  return (
    <main className="min-h-screen font-rubik">
      <Header />
      <HeroSection />
      <EnquirySection />
      <TestimonialsSection />
      <NewsSection />
      <Footer />
    </main>
  );
}
