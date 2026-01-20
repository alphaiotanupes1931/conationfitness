import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const latestPost = {
  title: "The Mental Game: Why Mindset Matters More Than Your Workout",
  excerpt: "As a trainer, I see it every day—the people who succeed aren't always the strongest or the fastest. They're the ones who show up when they don't feel like it. The ones who push through when their mind says quit. Here's what I've learned about building mental strength...",
  date: "December 15, 2024",
  category: "Mindset",
};

export const BlogPreview = () => {
  return (
    <section className="py-16 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Latest Post Label */}
          <div className="inline-block bg-accent/20 border border-accent/40 px-4 py-2 mb-6">
            <span className="font-display text-accent text-sm tracking-[0.15em]">
              LATEST POST
            </span>
          </div>

          {/* Post Title */}
          <h3 className="font-display text-3xl md:text-4xl text-foreground mb-6 italic">
            {latestPost.title}
          </h3>

          {/* Featured Image Placeholder */}
          <div className="relative aspect-video bg-gradient-to-br from-primary to-accent/30 mb-6 overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-background/80 backdrop-blur-sm px-6 py-3">
                <p className="font-display text-foreground text-lg">{latestPost.title}</p>
              </div>
            </div>
            {/* Category Badge */}
            <div className="absolute top-4 right-4 bg-background/90 px-3 py-1">
              <span className="font-display text-sm text-foreground">{latestPost.category}</span>
            </div>
          </div>

          {/* Excerpt */}
          <p className="font-body text-lg text-muted-foreground mb-8 leading-relaxed">
            {latestPost.excerpt}
          </p>

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/blog"
              className="font-display text-lg text-foreground hover:text-accent transition-colors tracking-wider"
            >
              View Blog &gt;
            </Link>
            <Link
              to="/blog"
              className="btn-accent flex items-center gap-2"
            >
              CONTINUE READING
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
