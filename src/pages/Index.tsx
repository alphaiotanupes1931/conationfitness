import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { ServicesPreview } from "@/components/ServicesPreview";
import { AboutPreview } from "@/components/AboutPreview";
import { TestimonialsPreview } from "@/components/TestimonialsPreview";
import { DailyQuote } from "@/components/DailyQuote";
import { CTASection } from "@/components/CTASection";
import { BlogPreview } from "@/components/BlogPreview";
import { AIAvatarTrainer } from "@/components/AIAvatarTrainer";
import { YouTubeContent } from "@/components/YouTubeContent";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <DailyQuote />
        <ServicesPreview />
        <AIAvatarTrainer />
  
        <AboutPreview />
        <TestimonialsPreview />
        
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
