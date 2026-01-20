import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const About = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero */}
      <section className="pt-32 pb-24 section-dark">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <p className="font-display text-accent text-lg tracking-[0.2em] mb-4">ABOUT US</p>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-primary-foreground mb-8">
              MEET YOUR
              <br />
              <span className="text-accent">COACH</span>
            </h1>
            <p className="font-body text-xl text-muted-foreground">
              Discover the story, mission, and person behind Conation Fitness.
            </p>
          </div>
        </div>
      </section>

      {/* About Chantel Mallory */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Photo */}
            <div className="relative">
              <div className="aspect-[4/5] bg-gradient-to-br from-primary to-accent/30 rounded-lg overflow-hidden">
                <img 
                  src="https://i.ibb.co/99LF4hNV/IMG-0524.jpg" 
                  alt="Chantel Mallory - Founder & Owner of Conation Fitness" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            
            <div>
              <p className="font-display text-accent text-lg tracking-[0.2em] mb-4">FOUNDER & OWNER</p>
              <h2 className="font-display text-4xl md:text-5xl text-foreground mb-8">CHANTEL MALLORY</h2>
              <p className="font-body text-lg text-muted-foreground mb-6">
                Chantel's journey into fitness began with a personal transformation. Like many, she struggled with consistency, motivation, and understanding what truly works. But through discipline and dedication, she discovered not just physical strength, but mental resilience.
              </p>
              <p className="font-body text-lg text-muted-foreground mb-6">
                With over 3 years as a certified personal trainer, Chantel has made it her mission to help others—especially within the African American community—access quality fitness guidance and take control of their health.
              </p>
              <p className="font-body text-lg text-muted-foreground mb-6">
                Her approach is rooted in understanding each client's unique story, challenges, and goals. She believes that fitness is not one-size-fits-all, and that true transformation happens when you have a guide who truly sees you.
              </p>
              <p className="font-body text-lg text-muted-foreground">
                As the founder and owner of Conation Fitness, Chantel is committed to creating a supportive environment where every client can discover their inner drive and achieve lasting transformation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-24 section-dark">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <p className="font-display text-accent text-lg tracking-[0.2em] mb-4">CREDENTIALS</p>
            <h2 className="font-display text-4xl md:text-5xl text-primary-foreground mb-4">CERTIFICATIONS</h2>
            <p className="font-body text-muted-foreground max-w-2xl mx-auto">
              Backed by industry-leading certifications to deliver expert guidance
            </p>
          </div>
          
          <div className="grid md:grid-cols-5 gap-6 max-w-6xl mx-auto">
            {/* NASM CPT */}
            <div className="bg-white rounded-lg p-6 text-center">
              <div className="w-24 h-24 mx-auto mb-4 flex items-center justify-center">
                <img 
                  src="https://i.ibb.co/r2khbSB2/13442383-10154150083743950-8553850781724889232-n-removebg-preview.png" 
                  alt="NASM Certified Personal Trainer" 
                  className="w-full h-full object-contain"
                />
              </div>
              <h3 className="font-display text-lg text-gray-900 mb-1">NASM</h3>
              <p className="font-body text-sm text-gray-600">Certified Personal Trainer</p>
            </div>

            {/* NASM Nutrition */}
            <div className="bg-white rounded-lg p-6 text-center">
              <div className="w-24 h-24 mx-auto mb-4 flex items-center justify-center">
                <img 
                  src="https://i.ibb.co/r2khbSB2/13442383-10154150083743950-8553850781724889232-n-removebg-preview.png" 
                  alt="NASM Certified Nutritionist" 
                  className="w-full h-full object-contain"
                />
              </div>
              <h3 className="font-display text-lg text-gray-900 mb-1">NASM</h3>
              <p className="font-body text-sm text-gray-600">Certified Nutritionist</p>
            </div>

            {/* FITOUR */}
            <div className="bg-white rounded-lg p-6 text-center">
              <div className="w-24 h-24 mx-auto mb-4 flex items-center justify-center">
                <img 
                  src="https://i.ibb.co/HDGzWvdp/Screenshot-2025-12-22-at-10-49-09-PM.png" 
                  alt="FITOUR Group Fitness" 
                  className="w-full h-full object-contain"
                />
              </div>
              <h3 className="font-display text-lg text-gray-900 mb-1">FITOUR</h3>
              <p className="font-body text-sm text-gray-600">Group Fitness Instructor</p>
            </div>

            {/* Red Cross CPR */}
            <div className="bg-white rounded-lg p-6 text-center">
              <div className="w-24 h-24 mx-auto mb-4 flex items-center justify-center">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/American_Red_Cross_logo.svg/1280px-American_Red_Cross_logo.svg.png" 
                  alt="Red Cross CPR Certified" 
                  className="w-full h-full object-contain"
                />
              </div>
              <h3 className="font-display text-lg text-gray-900 mb-1">Red Cross</h3>
              <p className="font-body text-sm text-gray-600">CPR Certified</p>
            </div>

            {/* Red Cross First Aid */}
            <div className="bg-white rounded-lg p-6 text-center">
              <div className="w-24 h-24 mx-auto mb-4 flex items-center justify-center">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/American_Red_Cross_logo.svg/1280px-American_Red_Cross_logo.svg.png" 
                  alt="Red Cross First Aid Certified" 
                  className="w-full h-full object-contain"
                />
              </div>
              <h3 className="font-display text-lg text-gray-900 mb-1">Red Cross</h3>
              <p className="font-body text-sm text-gray-600">First Aid Certified</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission and Purpose */}
      <section className="py-24 section-dark">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <p className="font-display text-accent text-lg tracking-[0.2em] mb-4">OUR PURPOSE</p>
            <h2 className="font-display text-4xl md:text-5xl text-primary-foreground mb-8">MISSION & VALUES</h2>
            <p className="font-body text-xl text-muted-foreground">
              Conation means the mental drive that turns thought into action. That's exactly what we help you find.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-secondary/10 border border-border/30 p-8 text-center">
              <h3 className="font-display text-xl text-primary-foreground mb-4">OUR MISSION</h3>
              <p className="font-body text-muted-foreground">
                To empower individuals especially within the African American community.
              </p>
            </div>

            <div className="bg-secondary/10 border border-border/30 p-8 text-center">
              <h3 className="font-display text-xl text-primary-foreground mb-4">OUR PURPOSE</h3>
              <p className="font-body text-muted-foreground">
                To build confidence, discipline, and lasting lifestyle that changes your life.
              </p>
            </div>

            <div className="bg-secondary/10 border border-border/30 p-8 text-center">
              <h3 className="font-display text-xl text-primary-foreground mb-4">OUR APPROACH</h3>
              <p className="font-body text-muted-foreground">
                We combine training,  nutrition, and even AI to deliver intelligent workout plans and data-driven insights.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Chantel Started Conation Fitness */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="font-display text-accent text-lg tracking-[0.2em] mb-4">THE PURPOSE</p>
              <h2 className="font-display text-4xl md:text-5xl text-foreground mb-8">WHY I STARTED CONATION FITNESS</h2>
              <p className="font-body text-lg text-muted-foreground mb-6">
                Conation Fitness was born from a deeply personal journey. Like so many others, I struggled for years with finding the right approach to fitness—jumping from program to program, feeling lost in generic advice that didn't speak to my experience or my body.
              </p>
              <p className="font-body text-lg text-muted-foreground mb-6">
                I saw a gap in the fitness industry: a lack of culturally relevant, personalized guidance for the African American community. Too often, our unique health challenges, body types, and cultural relationships with food and exercise were overlooked.
              </p>
              <p className="font-body text-lg text-muted-foreground">
                I started Conation Fitness to be the trainer and mentor I wish I had—someone who understands where you're coming from, meets you where you are, and helps you build sustainable habits that actually stick.
              </p>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-accent/20 to-accent/5 rounded-lg overflow-hidden">
                <video 
                  src="/aboutchantel.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;