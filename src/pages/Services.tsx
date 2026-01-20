import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CTASection } from "@/components/CTASection";
import { Check } from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  {
    title: "Personal Training",
    description: "One-on-one sessions designed specifically for your goals, fitness level, and schedule. Get personalized attention and customized workouts that deliver results.",
    features: ["Custom workout plans", "Form correction", "Progress tracking", "Flexible scheduling"],
  },
  {
    title: "Group Bootcamps",
    description: "High-intensity group sessions that build community while pushing you to your limits. Experience the power of training alongside others.",
    features: ["Community support", "High-energy atmosphere", "Full-body workouts", "All fitness levels"],
  },
  {
    title: "Online Coaching",
    description: "Remote training programs with video guidance, weekly check-ins, and real-time accountability—no matter where you are.",
    features: ["Video workout library", "Weekly check-ins", "App-based tracking", "24/7 support"],
  },
  {
    title: "Nutrition Guidance",
    description: "Custom meal plans and nutrition strategies designed to fuel your body, support your training, and accelerate your transformation.",
    features: ["Custom meal plans", "Macro tracking", "Recipe library", "Ongoing adjustments"],
  },
  {
    title: "Event Training",
    description: "Prepare for specific events, competitions, or milestones with targeted training programs designed for your deadline.",
    features: ["Goal-specific programs", "Peak timing", "Event prep", "Recovery planning"],
  },
  {
    title: "Local Bootcamps",
    description: "Community fitness events in your area. Join our regular outdoor and gym bootcamps to train with the Conation community.",
    features: ["Outdoor training", "Community events", "All welcome", "Regular schedule"],
  },
];

const plans = [
  {
    name: "Single Session",
    price: "$75",
    period: "per session",
    description: "Try a session before committing to a package.",
    features: [
      "1-hour personal training session",
      "Fitness assessment",
      "Custom workout",
      "Form guidance",
    ],
    popular: false,
  },
  {
    name: "Monthly Package",
    price: "$249",
    period: "per month",
    description: "The most popular choice for consistent progress.",
    features: [
      "4 personal training sessions",
      "Custom workout plan",
      "Nutrition guidance",
      "Progress tracking",
      "Email support",
      "App access",
    ],
    popular: true,
  },
  {
    name: "Premium Package",
    price: "$449",
    period: "per month",
    description: "Maximum results with comprehensive support.",
    features: [
      "8 personal training sessions",
      "Custom workout & meal plans",
      "Weekly check-ins",
      "24/7 messaging support",
      "App access with video library",
      "Bootcamp access included",
    ],
    popular: false,
  },
];

const bootcampPricing = [
  { name: "Drop-In", price: "$25", description: "Single bootcamp session" },
  { name: "5 Pack", price: "$100", description: "5 bootcamp sessions" },
  { name: "10 Pack", price: "$175", description: "10 bootcamp sessions" },
  { name: "Monthly Unlimited", price: "$150", description: "Unlimited bootcamp access" },
];

const Services = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero */}
      <section className="pt-32 pb-24 section-dark">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <p className="font-display text-accent text-lg tracking-[0.2em] mb-4">SERVICES & PRICING</p>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-primary-foreground mb-8">
              PROGRAMS DESIGNED
              <br />
              <span className="text-accent">FOR RESULTS</span>
            </h1>
            <p className="font-body text-xl text-muted-foreground max-w-2xl">
              Every service is built on the foundation of discipline, personalization, and accountability. Find the program that fits your lifestyle.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <p className="font-display text-accent text-lg tracking-[0.2em] mb-4">WHAT WE OFFER</p>
            <h2 className="font-display text-4xl md:text-5xl text-foreground">OUR SERVICES</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.title}
                className="bg-card border border-border p-8 card-hover"
              >
                <h3 className="font-display text-2xl text-foreground mb-4">{service.title}</h3>
                <p className="font-body text-muted-foreground mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 font-body text-sm text-foreground">
                      <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Personal Training Pricing */}
      <section className="py-24 section-dark">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <p className="font-display text-accent text-lg tracking-[0.2em] mb-4">PRICING</p>
            <h2 className="font-display text-4xl md:text-5xl text-primary-foreground mb-4">PERSONAL TRAINING</h2>
            <p className="font-body text-muted-foreground">One-on-one training packages</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative bg-card border p-8 card-hover ${
                  plan.popular ? "border-accent" : "border-border"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent px-4 py-1">
                    <span className="font-display text-sm text-accent-foreground tracking-wider">MOST POPULAR</span>
                  </div>
                )}
                
                <h3 className="font-display text-2xl text-foreground mb-2">{plan.name}</h3>
                <p className="font-body text-sm text-muted-foreground mb-6">{plan.description}</p>
                
                <div className="mb-6">
                  <span className="font-display text-5xl text-foreground">{plan.price}</span>
                  <span className="font-body text-muted-foreground ml-2">{plan.period}</span>
                </div>
                
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 font-body text-foreground">
                      <Check className="w-5 h-5 text-accent flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <Link
                  to="/contact"
                  className={`w-full block text-center font-display text-lg tracking-wider py-4 transition-all ${
                    plan.popular
                      ? "btn-accent"
                      : "border-2 border-foreground text-foreground hover:bg-foreground hover:text-background"
                  }`}
                >
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bootcamp Pricing */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">GROUP BOOTCAMPS</h2>
            <p className="font-body text-muted-foreground">High-energy group training sessions</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {bootcampPricing.map((item) => (
              <div key={item.name} className="bg-card border border-border p-6 text-center card-hover">
                <h3 className="font-display text-xl text-foreground mb-2">{item.name}</h3>
                <p className="font-display text-3xl text-accent mb-2">{item.price}</p>
                <p className="font-body text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Payment Info */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4 text-center">
          <h3 className="font-display text-2xl text-foreground mb-4">PAYMENT OPTIONS</h3>
          <p className="font-body text-muted-foreground max-w-2xl mx-auto">
            We accept all major credit cards through Stripe for secure, automated payments. 
            30% deposit required to start, with flexible monthly payment plans available.
          </p>
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  );
};

export default Services;