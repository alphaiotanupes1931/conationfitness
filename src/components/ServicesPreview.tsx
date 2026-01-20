import { Link } from "react-router-dom";

const services = [
  {
    title: "Personal Training",
    description: "One-on-one sessions tailored to your goals, fitness level, and schedule.",
  },
  {
    title: "Group Bootcamps",
    description: "High-energy group sessions that push you to your limits alongside community.",
  },
  {
    title: "Online Coaching",
    description: "Remote training programs with video guidance and real-time accountability.",
  },
  {
    title: "Nutrition Guidance",
    description: "Custom meal plans and nutrition strategies to fuel your transformation.",
  },
];

export const ServicesPreview = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="font-display text-accent text-lg tracking-[0.2em] mb-4">WHAT WE OFFER</p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground">
            OUR SERVICES
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group bg-card border border-border p-8 text-center card-hover"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <h3 className="font-display text-2xl text-foreground mb-4">{service.title}</h3>
              <p className="font-body text-muted-foreground">{service.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/services" className="btn-accent inline-block">
            View All Services
          </Link>
        </div>
      </div>
    </section>
  );
};