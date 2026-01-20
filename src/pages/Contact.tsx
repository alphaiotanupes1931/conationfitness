import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Mail, Phone, Instagram, Send, Facebook, Calendar, Dumbbell, Apple } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const TikTokIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
);

const ThreadsIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 192 192" fill="currentColor">
    <path d="M141.537 88.9883C140.71 88.5919 139.87 88.2104 139.019 87.8451C137.537 60.5382 122.616 44.905 97.5619 44.745C97.4484 44.7443 97.3355 44.7443 97.222 44.7443C82.2364 44.7443 69.7731 51.1409 62.102 62.7807L75.881 72.2328C81.6116 63.5383 90.6052 61.6848 97.2286 61.6848C97.3051 61.6848 97.3819 61.6848 97.4576 61.6855C105.707 61.7381 111.932 64.1366 115.961 68.814C118.893 72.2193 120.854 76.925 121.825 82.8638C114.511 81.6207 106.601 81.2385 98.145 81.7233C74.3247 83.0954 59.0111 96.9879 60.0396 116.292C60.5615 126.084 65.4397 134.508 73.775 140.011C80.8224 144.663 89.899 146.938 99.3323 146.423C111.79 145.74 121.563 140.987 128.381 132.296C133.559 125.696 136.834 117.143 138.28 106.366C144.217 109.949 148.617 114.664 151.047 120.332C155.179 129.967 155.42 145.8 142.501 158.708C131.182 170.016 117.576 174.908 97.0135 175.059C74.2042 174.89 56.9538 167.575 45.7381 153.317C35.2355 139.966 29.8077 120.682 29.6052 96C29.8077 71.3178 35.2355 52.0336 45.7381 38.6827C56.9538 24.4249 74.2039 17.11 97.0132 16.9405C120.004 17.1123 137.496 24.4614 149.034 38.7954C154.23 45.2584 158.1 53.1904 160.603 62.3184L176.702 57.8519C173.571 46.2911 168.499 36.3454 161.596 28.1601C147.091 10.8527 125.831 1.97679 97.0622 1.79391H96.9627C68.4055 1.97456 47.3591 10.7932 33.0432 27.9941C16.6261 47.7533 8.28656 76.0576 8.03226 96.0023C8.28656 115.948 16.6261 144.252 33.0432 164.012C47.3591 181.209 68.4049 190.024 96.9608 190.207H97.0618C122.03 190.013 140.021 183.245 154.836 168.419C175.468 147.768 174.82 121.323 168.14 106.052C163.411 95.1SEO 153.823 87.7198 141.537 88.9883ZM99.5005 130.605C87.0932 131.269 76.8003 124.382 76.2369 115.158C75.8186 108.069 81.0697 98.7962 98.8476 97.7245C101.255 97.5807 103.618 97.5128 105.937 97.5128C111.952 97.5128 117.669 98.0797 123.002 99.1699C121.206 121.671 111.001 129.967 99.5005 130.605Z"/>
  </svg>
);

const bookingOptions = [
  {
    icon: Calendar,
    title: "Fitness Consultation",
    description: "30-minute free consultation to discuss your fitness goals",
    link: "https://calendly.com/conationfitnessllc-get-started/30min-fitness-consultation",
  },
  {
    icon: Apple,
    title: "Nutrition Consultation",
    description: "Discuss your nutrition needs and get personalized guidance",
    link: "https://calendly.com/conationfitnessllc-get-started/nutrition-consultation",
  },
  {
    icon: Dumbbell,
    title: "Personal Training Session",
    description: "Book your one-on-one personal training session",
    link: "https://calendly.com/conationfitnessllc-get-started/personal-training-session",
  },
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "We'll get back to you within 24 hours.",
    });
    setFormData({ name: "", email: "", phone: "", service: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero */}
      <section className="pt-32 pb-24 section-dark">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <p className="font-display text-accent text-lg tracking-[0.2em] mb-4">CONTACT</p>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-primary-foreground mb-8">
              LET'S START YOUR
              <br />
              <span className="text-accent">JOURNEY</span>
            </h1>
            <p className="font-body text-xl text-muted-foreground max-w-2xl">
              Ready to transform? Book a free consultation and let's discuss how we can help you reach your goals.
            </p>
          </div>
        </div>
      </section>

      {/* Booking Options */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <p className="font-display text-accent text-lg tracking-[0.2em] mb-4">BOOK NOW</p>
            <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">SCHEDULE A SESSION</h2>
            <p className="font-body text-muted-foreground max-w-2xl mx-auto">
              Choose the consultation type that best fits your needs and book directly through Calendly.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {bookingOptions.map((option) => (
              <div
                key={option.title}
                className="bg-card border border-border p-8 text-center card-hover group"
              >
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mb-6 mx-auto group-hover:bg-accent transition-colors">
                  <option.icon className="w-8 h-8 text-accent group-hover:text-accent-foreground transition-colors" />
                </div>
                <h3 className="font-display text-xl text-foreground mb-3">{option.title}</h3>
                <p className="font-body text-muted-foreground mb-6">{option.description}</p>
                <a
                  href={option.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-accent inline-block w-full"
                >
                  Book Now
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-24 section-dark">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Form */}
            <div>
              <h2 className="font-display text-3xl text-primary-foreground mb-8">SEND A MESSAGE</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="font-display text-sm text-primary-foreground mb-2 block">NAME *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-secondary/10 border border-border/30 font-body text-primary-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
                
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="font-display text-sm text-primary-foreground mb-2 block">EMAIL *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-secondary/10 border border-border/30 font-body text-primary-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                  <div>
                    <label className="font-display text-sm text-primary-foreground mb-2 block">PHONE</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-secondary/10 border border-border/30 font-body text-primary-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="font-display text-sm text-primary-foreground mb-2 block">INTERESTED IN</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-secondary/10 border border-border/30 font-body text-primary-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="">Select a service...</option>
                    <option value="personal">Personal Training</option>
                    <option value="bootcamp">Group Bootcamps</option>
                    <option value="online">Online Coaching</option>
                    <option value="nutrition">Nutrition Guidance</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                
                <div>
                  <label className="font-display text-sm text-primary-foreground mb-2 block">MESSAGE *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-secondary/10 border border-border/30 font-body text-primary-foreground focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                  />
                </div>
                
                <button type="submit" className="btn-accent w-full flex items-center justify-center gap-2">
                  Send Message
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="font-display text-3xl text-primary-foreground mb-8">GET IN TOUCH</h2>
              
              <div className="space-y-8 mb-12">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <p className="font-display text-lg text-primary-foreground mb-1">Email</p>
                    <a href="mailto:info@conationfitness.com" className="font-body text-muted-foreground hover:text-accent transition-colors">
                      info@conationfitness.com |
                      conationfitness@gmail.com
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <p className="font-display text-lg text-primary-foreground mb-1">Phone</p>
                    <a href="tel:+14436819586" className="font-body text-muted-foreground hover:text-accent transition-colors">
                      (443)-681-9586
                    </a>
                  </div>
                </div>
              </div>

              {/* Social */}
              <div>
                <p className="font-display text-lg text-primary-foreground mb-4">FOLLOW US</p>
                <div className="flex gap-4">
                  <a
                    href="https://www.instagram.com/conationfitnessllc/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 border border-border/30 flex items-center justify-center hover:bg-accent hover:border-accent transition-all group"
                  >
                    <Instagram className="w-6 h-6 text-primary-foreground group-hover:text-accent-foreground" />
                  </a>
                  <a
                    href="https://www.facebook.com/chantel.mallory.3"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 border border-border/30 flex items-center justify-center hover:bg-accent hover:border-accent transition-all group"
                  >
                    <Facebook className="w-6 h-6 text-primary-foreground group-hover:text-accent-foreground" />
                  </a>
                  <a
                    href="https://www.tiktok.com/@conationfitnessllc"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 border border-border/30 flex items-center justify-center hover:bg-accent hover:border-accent transition-all group"
                  >
                    <TikTokIcon size={24} />
                  </a>
                  <a
                    href="https://www.threads.net/@conationfitnessllc"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 border border-border/30 flex items-center justify-center hover:bg-accent hover:border-accent transition-all group"
                  >
                    <ThreadsIcon size={24} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;