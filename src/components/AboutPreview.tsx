import { Link } from "react-router-dom";

const stats = [
  { value: "3+", label: "Years Experience" },
  { value: "Certified", label: "Personal Trainer" },
  { value: "100+", label: "Lives Changed" },
];

export const AboutPreview = () => {
  return (
    <section className="py-24 section-dark">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            

            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-primary-foreground mb-8">
              YOUR JOURNEY TO
              <br />
              <span className="text-accent">STRENGTH</span> STARTS HERE
            </h2>

            <p className="font-body text-lg text-muted-foreground mb-6">
              With over 3 years as a certified personal trainer, I&apos;ve
              dedicated my career to helping people, especially within the
              African American community take control of their health and
              transform their lives.
            </p>

            <p className="font-body text-lg text-muted-foreground mb-8">
              Conation Fitness isn&apos;t just about physical transformation.
              It&apos;s about building discipline, discovering your drive, and
              finding your purpose through fitness.
            </p>

            <div className="flex flex-wrap gap-8 mb-10">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-2xl text-primary-foreground">
                    {stat.value}
                  </p>
                  <p className="font-body text-sm text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <Link to="/about" className="btn-accent inline-block">
              Learn More About Me
            </Link>
          </div>

          {/* Image Element */}
          <div className="relative mt-12 lg:mt-24">
            <div className="aspect-square rounded-lg overflow-hidden bg-gradient-to-br from-accent/20 to-accent/5">
              <img
                src="https://i.ibb.co/nN10BCS2/ISIMG-995232.jpg"
                alt="Chantel - Certified Personal Trainer"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};