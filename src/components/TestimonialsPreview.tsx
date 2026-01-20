import { Link } from "react-router-dom";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Marcus J.",
    quote: "Conation Fitness changed my life. I've lost 40 pounds and gained confidence I never knew I had. The dedication and personalized approach made all the difference.",
    rating: 5,
  },
  {
    name: "Tasha W.",
    quote: "The bootcamp sessions are intense but so rewarding. The community support keeps me motivated, and I've never felt stronger in my life.",
    rating: 5,
  },
  {
    name: "Devon R.",
    quote: "As someone who struggled with consistency, having a trainer who truly understands where I come from has been life-changing. Best investment I've ever made.",
    rating: 5,
  },
];

export const TestimonialsPreview = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="font-display text-accent text-lg tracking-[0.2em] mb-4">TESTIMONIALS</p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground">
            SUCCESS STORIES
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className="bg-card border border-border p-8 relative card-hover"
            >
              <Quote className="w-10 h-10 text-accent/20 absolute top-6 right-6" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>
              
              <p className="font-body text-foreground mb-6 italic">
                "{testimonial.quote}"
              </p>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center">
                  <span className="font-display text-xl text-accent">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <p className="font-display text-lg text-foreground">{testimonial.name}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/testimonials" className="btn-accent inline-block">
            View All Stories
          </Link>
        </div>
      </div>
    </section>
  );
};
