import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArrowRight, Calendar } from "lucide-react";
import { Link } from "react-router-dom";

const blogPosts = [
  {
    id: 1,
    title: "The Mental Game: Why Mindset Matters More Than Your Workout",
    excerpt: "As a trainer, I see it every day—the people who succeed aren't always the strongest or the fastest. They're the ones who show up when they don't feel like it.",
    date: "December 15, 2024",
    category: "Mindset",
  },
  {
    id: 2,
    title: "5 Nutrition Myths Holding You Back",
    excerpt: "Let's bust some of the most common nutrition myths I hear from clients. These misconceptions might be sabotaging your progress without you even knowing.",
    date: "December 10, 2024",
    category: "Nutrition",
  },
  {
    id: 3,
    title: "Building Consistency: Start Small, Win Big",
    excerpt: "Everyone wants to go all-in on day one. But here's the truth—sustainable fitness isn't about intensity, it's about consistency. Here's how to build habits that stick.",
    date: "December 5, 2024",
    category: "Training",
  },
  {
    id: 4,
    title: "Recovery Is Part of the Work",
    excerpt: "You don't get stronger in the gym—you get stronger when you rest. Understanding recovery is the key to unlocking your next level of fitness.",
    date: "November 28, 2024",
    category: "Recovery",
  },
];

const Blog = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero */}
      <section className="pt-32 pb-24 section-dark">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <p className="font-display text-accent text-lg tracking-[0.2em] mb-4">THE BLOG</p>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-primary-foreground mb-8">
              THOUGHTS ON
              <br />
              <span className="text-accent">FITNESS & LIFE</span>
            </h1>
            <p className="font-body text-xl text-muted-foreground max-w-2xl">
              Real talk about training, nutrition, mindset, and the journey to becoming your strongest self.
            </p>
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 max-w-4xl mx-auto">
            {blogPosts.map((post) => (
              <article key={post.id} className="border-b border-border pb-12 last:border-b-0">
                <div className="flex items-center gap-4 mb-4">
                  <span className="bg-accent/20 border border-accent/40 px-3 py-1">
                    <span className="font-display text-accent text-xs tracking-[0.1em]">
                      {post.category.toUpperCase()}
                    </span>
                  </span>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span className="font-body text-sm">{post.date}</span>
                  </div>
                </div>
                
                <h2 className="font-display text-2xl md:text-3xl text-foreground mb-4 hover:text-accent transition-colors cursor-pointer">
                  {post.title}
                </h2>
                
                <p className="font-body text-lg text-muted-foreground mb-6">
                  {post.excerpt}
                </p>
                
                <button className="font-display text-accent hover:text-accent/80 transition-colors tracking-wider flex items-center gap-2">
                  READ MORE
                  <ArrowRight className="w-4 h-4" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blog;
