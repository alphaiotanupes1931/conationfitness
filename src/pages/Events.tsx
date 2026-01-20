import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Calendar, Clock, MapPin, Users } from "lucide-react";

const upcomingEvents = [
  {
    title: "Saturday Morning Bootcamp",
    date: "Every Saturday",
    time: "8:00 AM - 9:00 AM",
    location: "Piedmont Park, Atlanta",
    type: "Bootcamp",
    spots: "20 spots available",
  },
  {
    title: "New Year Transformation Challenge",
    date: "January 1 - February 28",
    time: "Various times",
    location: "Online + In-Person",
    type: "Challenge",
    spots: "Registration open",
  },
  {
    title: "Community Fitness Day",
    date: "First Sunday of each month",
    time: "10:00 AM - 12:00 PM",
    location: "Grant Park, Atlanta",
    type: "Community Event",
    spots: "Free & open to all",
  },
  {
    title: "Wednesday Evening HIIT",
    date: "Every Wednesday",
    time: "6:30 PM - 7:30 PM",
    location: "Conation Fitness Studio",
    type: "Bootcamp",
    spots: "15 spots available",
  },
];

const resourceLocations = [
  {
    name: "Atlanta Community Food Bank",
    address: "732 Joseph E. Lowery Blvd NW",
    type: "Food Bank",
  },
  {
    name: "Hosea Helps",
    address: "1495 Olde Watts Dr SW",
    type: "Food Assistance",
  },
  {
    name: "Open Hand Atlanta",
    address: "176 Ottley Dr NE",
    type: "Prepared Meals",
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
              From weekly bootcamps to special challenges, find events that fit your schedule and push your limits.
            </p>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">UPCOMING EVENTS</h2>
            <p className="font-body text-muted-foreground">Mark your calendar and join us</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {upcomingEvents.map((event) => (
              <div
                key={event.title}
                className="bg-card border border-border p-8 card-hover"
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="bg-accent/20 text-accent font-display text-sm px-3 py-1">
                    {event.type}
                  </span>
                </div>
                
                <h3 className="font-display text-2xl text-foreground mb-4">{event.title}</h3>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3 text-muted-foreground font-body">
                    <Calendar className="w-5 h-5 text-accent" />
                    {event.date}
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground font-body">
                    <Clock className="w-5 h-5 text-accent" />
                    {event.time}
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground font-body">
                    <MapPin className="w-5 h-5 text-accent" />
                    {event.location}
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground font-body">
                    <Users className="w-5 h-5 text-accent" />
                    {event.spots}
                  </div>
                </div>
                
                <button className="btn-accent w-full">Register Now</button>
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* Resource Center */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <p className="font-display text-accent text-lg tracking-[0.2em] mb-4">RESOURCES</p>
            <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
              HEALTHY FOOD ACCESS
            </h2>
            <p className="font-body text-muted-foreground max-w-2xl mx-auto">
              Part of our mission is making health accessible. Here are local resources for nutritious food access in the Atlanta area.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {resourceLocations.map((location) => (
              <div key={location.name} className="bg-card border border-border p-6 text-center">
                <span className="bg-accent/20 text-accent font-display text-xs px-2 py-1 mb-4 inline-block">
                  {location.type}
                </span>
                <h3 className="font-display text-xl text-foreground mb-2">{location.name}</h3>
                <p className="font-body text-sm text-muted-foreground">{location.address}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Events;
