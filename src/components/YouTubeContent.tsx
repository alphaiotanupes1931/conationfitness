import { Play, ExternalLink } from "lucide-react";
import { useState } from "react";

const videos = [
  {
    id: "video1",
    title: "Full Body HIIT Workout",
    thumbnail: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=225&fit=crop",
    duration: "25:00",
    youtubeId: "dQw4w9WgXcQ", // Replace with actual YouTube IDs
  },
  {
    id: "video2",
    title: "Beginner Strength Training",
    thumbnail: "https://images.unsplash.com/photo-1581009146145-b5ef050c149a?w=400&h=225&fit=crop",
    duration: "32:15",
    youtubeId: "dQw4w9WgXcQ",
  },
  {
    id: "video3",
    title: "Core & Abs Burner",
    thumbnail: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=225&fit=crop",
    duration: "18:45",
    youtubeId: "dQw4w9WgXcQ",
  },
];

export const YouTubeContent = () => {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  return (
    <section className="py-24 section-light">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="font-display text-accent text-lg tracking-[0.2em] mb-4">YOUTUBE</p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
            FREE <span className="text-accent">WORKOUT</span> CONTENT
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
            Access our library of free workout videos on YouTube. From beginners to advanced athletes, there's something for everyone.
          </p>
        </div>

        {/* Featured Video */}
        {activeVideo && (
          <div className="mb-12">
            <div className="aspect-video max-w-4xl mx-auto rounded-lg overflow-hidden bg-primary">
              <iframe
                src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1`}
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          </div>
        )}

        {/* Video Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {videos.map((video) => (
            <div
              key={video.id}
              className="group cursor-pointer"
              onClick={() => setActiveVideo(video.youtubeId)}
            >
              <div className="relative aspect-video rounded-lg overflow-hidden mb-4">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-primary/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center">
                    <Play className="w-8 h-8 text-accent-foreground ml-1" />
                  </div>
                </div>
                <span className="absolute bottom-2 right-2 bg-primary/80 text-primary-foreground text-sm px-2 py-1 rounded font-body">
                  {video.duration}
                </span>
              </div>
              <h3 className="font-display text-xl text-foreground group-hover:text-accent transition-colors">
                {video.title}
              </h3>
            </div>
          ))}
        </div>

        {/* YouTube Channel CTA */}
        <div className="text-center mt-12">
          <a
            href="https://youtube.com/@conationfitness"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 btn-accent"
          >
            <span>Subscribe on YouTube</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
