import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CTASection } from "@/components/CTASection";
import { Calendar, MapPin, Clock, Monitor } from "lucide-react";
import Events from "./components/events";

const upcomingEvents = [
  {
    title: "Saturday Morning Bootcamp",
    date: "Every Saturday",
    time: "8:00 AM - 9:00 AM",
    location: "Baltimore County, MD",
    description: "High-energy outdoor bootcamp to kickstart your weekend. All fitness levels welcome.",
  },
  {
    title: "Community Fitness Day",
    date: "Coming Soon",
    time: "TBA",
    location: "TBA",
    description: "A free community event bringing together fitness enthusiasts for a day of workouts, wellness, and connection.",
  },
];

const Events = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero */}
      <section className="pt-32 pb-24 section-dark">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <p className="font-display text-accent text-lg tracking-[0.2em] mb-4">EVENTS</p>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-primary-foreground mb-8">
              JOIN THE
              <br />
              <span className="text-accent">COMMUNITY</span>
            </h1>
            <p className="font-body text-xl text-muted-foreground max-w-2xl">
              Connect with the Conation Fitness community through our events, bootcamps, and virtual training sessions.
            </p>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <p className="font-display text-accent text-lg tracking-[0.2em] mb-4">MARK YOUR CALENDAR</p>
            <h2 className="font-display text-4xl md:text-5xl text-foreground">UPCOMING EVENTS</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {upcomingEvents.map((event) => (
              <div
                key={event.title}
                className="bg-card border border-border p-8 card-hover"
              >
                <h3 className="font-display text-2xl text-foreground mb-4">{event.title}</h3>
                <p className="font-body text-muted-foreground mb-6">{event.description}</p>
                
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-accent" />
                    <span className="font-body text-foreground">{event.date}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-accent" />
                    <span className="font-body text-foreground">{event.time}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-accent" />
                    <span className="font-body text-foreground">{event.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* More Coming Soon */}
          <div className="text-center mt-16">
            <div className="inline-block bg-accent/10 border border-accent/30 px-8 py-4 rounded-lg">
              <p className="font-display text-accent text-lg tracking-wider">MORE EVENTS COMING SOON</p>
              <p className="font-body text-muted-foreground mt-2">
                Stay tuned for workshops, challenges, and community gatherings.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Virtual Training - Coming Soon */}
      <section className="py-24 section-dark">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-8">
              <Monitor className="w-10 h-10 text-accent" />
            </div>
            
            <p className="font-display text-accent text-lg tracking-[0.2em] mb-4">COMING SOON</p>
            <h2 className="font-display text-4xl md:text-5xl text-primary-foreground mb-6">VIRTUAL TRAINING</h2>
            
            <p className="font-body text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Train with Conation Fitness from anywhere in the world. Our virtual training platform is currently in development and will feature live classes, on-demand workouts, and real-time coaching.
            </p>

            <div className="grid sm:grid-cols-3 gap-6 mt-12">
              <div className="bg-secondary/10 border border-border/30 p-6 text-center">
                <h3 className="font-display text-lg text-primary-foreground mb-2">Live Classes</h3>
                <p className="font-body text-sm text-muted-foreground">Real-time group workouts from home</p>
              </div>
              <div className="bg-secondary/10 border border-border/30 p-6 text-center">
                <h3 className="font-display text-lg text-primary-foreground mb-2">On-Demand Library</h3>
                <p className="font-body text-sm text-muted-foreground">Workout anytime, anywhere</p>
              </div>
              <div className="bg-secondary/10 border border-border/30 p-6 text-center">
                <h3 className="font-display text-lg text-primary-foreground mb-2">1-on-1 Coaching</h3>
                <p className="font-body text-sm text-muted-foreground">Personal training via video call</p>
              </div>
            </div>

            <div className="mt-12">
              <p className="font-body text-muted-foreground mb-4">Want to be notified when virtual training launches?</p>
              <a 
                href="/contact" 
                className="btn-accent inline-block"
              >
                Join the Waitlist
              </a>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  );
};

export default Events;