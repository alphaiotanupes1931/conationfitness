import { Link } from "react-router-dom";
import heroVideo from "@/assets/hero-fitness.mp4";

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={heroVideo} type="video/mp4" />
        {/* Fallback for browsers that don't support video */}
        Your browser does not support the video tag.
      </video>
      
      {/* Overlay */}
      <div className="absolute inset-0 hero-overlay" />
      
      {/* Content */}
      <div className="relative z-50 container mx-auto px-4 text-center pt-32 md:pt-40">
        {/* Logo Image - Centered */}
        <div className="mb-12 opacity-0 animate-fade-in-up">
          <img 
            src="https://i.ibb.co/XxzCCbc0/Screenshot-2026-01-15-at-12-11-27-AM-removebg-preview.png" 
            alt="Conation Fitness" 
            className="mx-auto w-[400px] md:w-[600px] lg:w-[800px] h-auto"
          />
        </div>
        
        {/* Pyramid Text Structure */}
        <div className="mb-12 opacity-0 animate-fade-in-up delay-200">
          <p className="font-body text-lg md:text-xl text-gray-300 mb-2">
            Transform your body. Elevate your mind.
          </p>
          <p className="font-body text-base md:text-lg text-gray-400 max-w-3xl mx-auto">
            Discover the power of purpose driven fitness with a certified personal trainer.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-2 justify-center opacity-0 animate-fade-in-up delay-300">
          <Link 
            to="/contact" 
            className="btn-accent animate-pulse-glow px-16 py-5"
          >
            Start Your Journey
          </Link>
          <Link 
            to="/services" 
            className="btn-outline-light px-16 py-5"
          >
            View Services
          </Link>
        </div>
      </div>
    </section>
  );
};