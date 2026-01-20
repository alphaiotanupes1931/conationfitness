import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CTASection } from "@/components/CTASection";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Marcus Johnson",
    transformation: "Lost 40 lbs in 6 months",
    quote: "Conation Fitness changed my life. I've lost 40 pounds and gained confidence I never knew I had. The dedication and personalized approach made all the difference. For the first time, I actually look forward to working out.",
    rating: 5,
    beforeImage: "https://i.insider.com/66ed9599d17aa3c7b2b48d19?width=1200&format=jpeg",
    afterImage: "https://i.insider.com/66ed9599d17aa3c7b2b48d19?width=1200&format=jpeg",
  },
  {
    name: "Tasha Williams",
    transformation: "First 5K completed",
    quote: "The bootcamp sessions are intense but so rewarding. The community support keeps me motivated, and I've never felt stronger in my life. I went from barely being able to run to completing my first 5K!",
    rating: 5,
    beforeImage: "https://i.insider.com/66ed9599d17aa3c7b2b48d19?width=1200&format=jpeg",
    afterImage: "https://i.insider.com/66ed9599d17aa3c7b2b48d19?width=1200&format=jpeg",
  },
  {
    name: "Devon Richardson",
    transformation: "Gained 20 lbs muscle",
    quote: "As someone who struggled with consistency, having a trainer who truly understands where I come from has been life-changing. Best investment I've ever made in myself. The accountability factor alone is worth every penny.",
    rating: 5,
    beforeImage: "https://i.insider.com/66ed9599d17aa3c7b2b48d19?width=1200&format=jpeg",
    afterImage: "https://i.insider.com/66ed9599d17aa3c7b2b48d19?width=1200&format=jpeg",
  },
  {
    name: "Keisha Brown",
    transformation: "Reversed pre-diabetes",
    quote: "Not only did I transform my body, but I transformed my health. My doctor was amazed at my progress. The nutrition guidance combined with the training gave me my life back. I'm no longer pre-diabetic!",
    rating: 5,
    beforeImage: "https://i.insider.com/66ed9599d17aa3c7b2b48d19?width=1200&format=jpeg",
    afterImage: "https://i.insider.com/66ed9599d17aa3c7b2b48d19?width=1200&format=jpeg",
  },
  {
    name: "Jamal Carter",
    transformation: "Athlete prep achieved",
    quote: "I needed to get in shape for a competition, and Conation delivered. The event-specific training was exactly what I needed. I performed better than I ever imagined possible.",
    rating: 5,
    beforeImage: "https://i.insider.com/66ed9599d17aa3c7b2b48d19?width=1200&format=jpeg",
    afterImage: "https://i.insider.com/66ed9599d17aa3c7b2b48d19?width=1200&format=jpeg",
  },
  {
    name: "Aaliyah Thompson",
    transformation: "Post-pregnancy fitness",
    quote: "After having my baby, I felt lost in my own body. Conation helped me rebuild my strength safely and effectively. The understanding and patience shown made all the difference in my journey.",
    rating: 5,
    beforeImage: "https://i.insider.com/66ed9599d17aa3c7b2b48d19?width=1200&format=jpeg",
    afterImage: "https://i.insider.com/66ed9599d17aa3c7b2b48d19?width=1200&format=jpeg",
  },
];

const Testimonials = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero */}
      <section className="pt-32 pb-24 section-dark">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <p className="font-display text-accent text-lg tracking-[0.2em] mb-4">TESTIMONIALS</p>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-primary-foreground mb-8">
              REAL PEOPLE
              <br />
              <span className="text-accent">REAL RESULTS</span>
            </h1>
            <p className="font-body text-xl text-muted-foreground max-w-2xl">
              Don't just take our word for it. Hear from the community who have transformed their lives through dedication and discipline.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Quote */}
      <section className="py-16 bg-accent">
        <div className="container mx-auto px-4 text-center">
          <Quote className="w-16 h-16 text-accent-foreground/30 mx-auto mb-6" />
          <blockquote className="font-display text-2xl md:text-4xl text-accent-foreground mb-4 max-w-4xl mx-auto">
            "The only workout you'll regret is the one you didn't do."
          </blockquote>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.name}
                className="bg-card border border-border overflow-hidden card-hover"
              >
                {/* Before & After Photos */}
                <div className="grid grid-cols-2">
                  <div className="relative aspect-[4/5] bg-muted">
                    {testimonial.beforeImage ? (
                      <img 
                        src={testimonial.beforeImage} 
                        alt={`${testimonial.name} before`}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-muted to-muted/50">
                        <span className="font-display text-muted-foreground text-sm">BEFORE</span>
                      </div>
                    )}
                    <span className="absolute bottom-2 left-2 bg-black/70 px-2 py-1 text-xs font-display text-white">
                      BEFORE
                    </span>
                  </div>
                  <div className="relative aspect-[4/5] bg-muted">
                    {testimonial.afterImage ? (
                      <img 
                        src={testimonial.afterImage} 
                        alt={`${testimonial.name} after`}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-accent/20 to-accent/5">
                        <span className="font-display text-accent text-sm">AFTER</span>
                      </div>
                    )}
                    <span className="absolute bottom-2 left-2 bg-accent px-2 py-1 text-xs font-display text-white">
                      AFTER
                    </span>
                  </div>
                </div>

                <div className="p-8">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                    ))}
                  </div>
                  
                  <p className="font-body text-foreground mb-6 italic leading-relaxed">
                    "{testimonial.quote}"
                  </p>
                  
                  <div className="border-t border-border pt-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center">
                        <span className="font-display text-xl text-accent">
                          {testimonial.name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <p className="font-display text-lg text-foreground">{testimonial.name}</p>
                        <p className="font-body text-sm text-accent">{testimonial.transformation}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  );
};

export default Testimonials;