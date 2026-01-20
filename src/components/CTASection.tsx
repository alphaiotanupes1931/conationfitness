import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export const CTASection = () => {
  return (
    <section className="py-24 section-dark relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-accent rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <p className="font-display text-accent text-lg tracking-[0.2em] mb-4">
            READY TO TRANSFORM?
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-primary-foreground mb-8">
            YOUR BEST SELF IS
            <br />
            <span className="text-accent">WAITING</span>
          </h2>
          <p className="font-body text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
            Take the first step towards your transformation. Book a free consultation and discover how Conation Fitness can help you achieve your goals.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="btn-accent inline-flex items-center justify-center gap-2">
              Book Free Consultation
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/pricing" className="btn-outline-light inline-flex items-center justify-center gap-2">
              View Pricing
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
