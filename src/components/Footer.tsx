import { Link } from "react-router-dom";
import { Instagram, Youtube, Mail, Phone, MapPin, Facebook, ArrowUp } from "lucide-react";
import logo from "@/assets/conation-logo.webp";

const TikTokIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
);

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

export const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Link to="/" className="inline-block mb-4">
              <img src={logo} alt="Conation Fitness" className="h-10 w-auto" />
            </Link>
            <p className="text-muted-foreground mb-6 font-body">
              Things don't get easier, you just get better.
            </p>
            <div className="flex gap-4">
              <a
                href="  https://www.instagram.com/conationfitnessllc/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-border/30 flex items-center justify-center hover:bg-accent hover:border-accent transition-all"
              >
                <Instagram size={20} />
              </a>

                   <a
                href="https://www.facebook.com/chantel.mallory.3"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-border/30 flex items-center justify-center hover:bg-accent hover:border-accent transition-all"
              >
                <Facebook size={20} />
              </a>
            
             
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-xl mb-6">Quick Links</h4>
            <ul className="space-y-3 font-body">
              <li><Link to="/about" className="text-muted-foreground hover:text-accent transition-colors">About</Link></li>
              <li><Link to="/services" className="text-muted-foreground hover:text-accent transition-colors">Services</Link></li>
              <li><Link to="/pricing" className="text-muted-foreground hover:text-accent transition-colors">Pricing</Link></li>
              <li><Link to="/testimonials" className="text-muted-foreground hover:text-accent transition-colors">Testimonials</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-xl mb-6">Services</h4>
            <ul className="space-y-3 font-body">
              <li className="text-muted-foreground">Personal Training</li>
              <li className="text-muted-foreground">Group Bootcamps</li>
              <li className="text-muted-foreground">Online Coaching</li>
              <li className="text-muted-foreground">Nutrition Planning</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-xl mb-6">Contact</h4>
            <ul className="space-y-4 font-body">
              <li className="flex items-center gap-3 text-muted-foreground">
                <Mail size={18} className="text-accent" />
                info@conationfitness.com | conationfitness@gmail.com
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Phone size={18} className="text-accent" />
                (443)-681-9586
              </li>
              
            </ul>
          </div>
        </div>

        <div className="border-t border-border/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm font-body">
            © {new Date().getFullYear()} Conation Fitness. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm font-body">
            <Link to="/privacy" className="text-muted-foreground hover:text-accent transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="text-muted-foreground hover:text-accent transition-colors">Terms of Service</Link>
          </div>
        </div>

        {/* Return to Top Button */}
        <div className="flex justify-center mt-8">
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors font-display text-sm tracking-wider"
          >
            <ArrowUp size={18} className="group-hover:-translate-y-1 transition-transform" />
            BACK TO TOP
          </button>
        </div>
      </div>
    </footer>
  );
};