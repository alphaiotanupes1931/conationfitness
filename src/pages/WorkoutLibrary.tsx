import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CTASection } from "@/components/CTASection";
import { Play, Image, Filter } from "lucide-react";
import { useState } from "react";

type ContentType = "all" | "video" | "photo";
type Category = "all" | "chest" | "back" | "shoulders" | "biceps" | "triceps" | "quads" | "hamstrings" | "glutes" | "calves" | "core" | "stretching" | "full-body";

const workouts = [
  // Chest
  {
    id: 1,
    title: "Bench Press Fundamentals",
    type: "video" as const,
    category: "chest" as const,
    thumbnail: "https://images.unsplash.com/photo-1534368959876-26bf04f2c947?w=600&h=400&fit=crop",
    duration: "20 min",
    difficulty: "Beginner",
  },
  {
    id: 2,
    title: "Chest Fly Variations",
    type: "photo" as const,
    category: "chest" as const,
    thumbnail: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&h=400&fit=crop",
    images: 8,
    difficulty: "Intermediate",
  },
  // Back
  {
    id: 3,
    title: "Lat Pulldown Technique",
    type: "video" as const,
    category: "back" as const,
    thumbnail: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop",
    duration: "15 min",
    difficulty: "Beginner",
  },
  {
    id: 4,
    title: "Deadlift Form Guide",
    type: "photo" as const,
    category: "back" as const,
    thumbnail: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&h=400&fit=crop",
    images: 10,
    difficulty: "Advanced",
  },
  {
    id: 5,
    title: "Row Variations",
    type: "video" as const,
    category: "back" as const,
    thumbnail: "https://images.unsplash.com/photo-1581009146145-b5ef050c149a?w=600&h=400&fit=crop",
    duration: "25 min",
    difficulty: "Intermediate",
  },
  // Shoulders
  {
    id: 6,
    title: "Shoulder Press Basics",
    type: "video" as const,
    category: "shoulders" as const,
    thumbnail: "https://images.unsplash.com/photo-1581009137042-c552e485697a?w=600&h=400&fit=crop",
    duration: "18 min",
    difficulty: "Beginner",
  },
  {
    id: 7,
    title: "Lateral Raise Guide",
    type: "photo" as const,
    category: "shoulders" as const,
    thumbnail: "https://images.unsplash.com/photo-1532029837206-abbe2b7620e3?w=600&h=400&fit=crop",
    images: 6,
    difficulty: "Intermediate",
  },
  // Biceps
  {
    id: 8,
    title: "Bicep Curl Variations",
    type: "video" as const,
    category: "biceps" as const,
    thumbnail: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&h=400&fit=crop",
    duration: "20 min",
    difficulty: "Beginner",
  },
  {
    id: 9,
    title: "Hammer Curl Form",
    type: "photo" as const,
    category: "biceps" as const,
    thumbnail: "https://images.unsplash.com/photo-1581009146145-b5ef050c149a?w=600&h=400&fit=crop",
    images: 5,
    difficulty: "Beginner",
  },
  // Triceps
  {
    id: 10,
    title: "Tricep Pushdown Mastery",
    type: "video" as const,
    category: "triceps" as const,
    thumbnail: "https://images.unsplash.com/photo-1530822847156-5df684ec5ee1?w=600&h=400&fit=crop",
    duration: "15 min",
    difficulty: "Beginner",
  },
  {
    id: 11,
    title: "Skull Crushers Guide",
    type: "photo" as const,
    category: "triceps" as const,
    thumbnail: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=600&h=400&fit=crop",
    images: 7,
    difficulty: "Intermediate",
  },
  // Quads
  {
    id: 12,
    title: "Squat Fundamentals",
    type: "video" as const,
    category: "quads" as const,
    thumbnail: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=600&h=400&fit=crop",
    duration: "25 min",
    difficulty: "Beginner",
  },
  {
    id: 13,
    title: "Leg Extension Form",
    type: "photo" as const,
    category: "quads" as const,
    thumbnail: "https://images.unsplash.com/photo-1434608519344-49d77a699e1d?w=600&h=400&fit=crop",
    images: 6,
    difficulty: "Beginner",
  },
  {
    id: 14,
    title: "Lunge Variations",
    type: "video" as const,
    category: "quads" as const,
    thumbnail: "https://images.unsplash.com/photo-1434682881908-b43d0467b798?w=600&h=400&fit=crop",
    duration: "20 min",
    difficulty: "Intermediate",
  },
  // Hamstrings
  {
    id: 15,
    title: "Romanian Deadlift Guide",
    type: "video" as const,
    category: "hamstrings" as const,
    thumbnail: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&h=400&fit=crop",
    duration: "18 min",
    difficulty: "Intermediate",
  },
  {
    id: 16,
    title: "Leg Curl Technique",
    type: "photo" as const,
    category: "hamstrings" as const,
    thumbnail: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&h=400&fit=crop",
    images: 5,
    difficulty: "Beginner",
  },
  // Glutes
  {
    id: 17,
    title: "Hip Thrust Mastery",
    type: "video" as const,
    category: "glutes" as const,
    thumbnail: "https://images.unsplash.com/photo-1549576490-b0b4831ef60a?w=600&h=400&fit=crop",
    duration: "22 min",
    difficulty: "Intermediate",
  },
  {
    id: 18,
    title: "Glute Bridge Variations",
    type: "photo" as const,
    category: "glutes" as const,
    thumbnail: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&h=400&fit=crop",
    images: 8,
    difficulty: "Beginner",
  },
  // Calves
  {
    id: 19,
    title: "Calf Raise Techniques",
    type: "video" as const,
    category: "calves" as const,
    thumbnail: "https://images.unsplash.com/photo-1434682881908-b43d0467b798?w=600&h=400&fit=crop",
    duration: "12 min",
    difficulty: "Beginner",
  },
  // Core
  {
    id: 20,
    title: "Core Stability Basics",
    type: "video" as const,
    category: "core" as const,
    thumbnail: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop",
    duration: "20 min",
    difficulty: "Beginner",
  },
  {
    id: 21,
    title: "Plank Variations",
    type: "photo" as const,
    category: "core" as const,
    thumbnail: "https://images.unsplash.com/photo-1566241142559-40e1dab266c6?w=600&h=400&fit=crop",
    images: 10,
    difficulty: "Intermediate",
  },
  {
    id: 22,
    title: "Ab Circuit Workout",
    type: "video" as const,
    category: "core" as const,
    thumbnail: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop",
    duration: "15 min",
    difficulty: "Advanced",
  },
  // Stretching
  {
    id: 23,
    title: "Morning Stretch Routine",
    type: "video" as const,
    category: "stretching" as const,
    thumbnail: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=400&fit=crop",
    duration: "15 min",
    difficulty: "Beginner",
  },
  {
    id: 24,
    title: "Post-Workout Stretches",
    type: "photo" as const,
    category: "stretching" as const,
    thumbnail: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&h=400&fit=crop",
    images: 12,
    difficulty: "Beginner",
  },
  {
    id: 25,
    title: "Hip Mobility Flow",
    type: "video" as const,
    category: "stretching" as const,
    thumbnail: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=400&fit=crop",
    duration: "20 min",
    difficulty: "Intermediate",
  },
  // Full Body
  {
    id: 26,
    title: "Full Body HIIT",
    type: "video" as const,
    category: "full-body" as const,
    thumbnail: "https://images.unsplash.com/photo-1549576490-b0b4831ef60a?w=600&h=400&fit=crop",
    duration: "30 min",
    difficulty: "Advanced",
  },
  {
    id: 27,
    title: "Total Body Strength",
    type: "video" as const,
    category: "full-body" as const,
    thumbnail: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop",
    duration: "45 min",
    difficulty: "Intermediate",
  },
];

const categories = [
  { id: "all", label: "All" },
  { id: "chest", label: "Chest" },
  { id: "back", label: "Back" },
  { id: "shoulders", label: "Shoulders" },
  { id: "biceps", label: "Biceps" },
  { id: "triceps", label: "Triceps" },
  { id: "quads", label: "Quads" },
  { id: "hamstrings", label: "Hamstrings" },
  { id: "glutes", label: "Glutes" },
  { id: "calves", label: "Calves" },
  { id: "core", label: "Core" },
  { id: "stretching", label: "Stretching" },
  { id: "full-body", label: "Full Body" },
];

const WorkoutLibrary = () => {
  const [contentType, setContentType] = useState<ContentType>("all");
  const [category, setCategory] = useState<Category>("all");

  const filteredWorkouts = workouts.filter((workout) => {
    const typeMatch = contentType === "all" || workout.type === contentType;
    const categoryMatch = category === "all" || workout.category === category;
    return typeMatch && categoryMatch;
  });

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-16 section-dark">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <p className="font-display text-accent text-lg tracking-[0.2em] mb-4">WORKOUT LIBRARY</p>
              <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-primary-foreground mb-6">
                TRAIN <span className="text-accent">ANYWHERE</span>
              </h1>
              <p className="font-body text-xl text-muted-foreground">
                Access our complete collection of workout videos and photo guides. Learn proper form, discover new exercises, and level up your fitness journey.
              </p>
            </div>
          </div>
        </section>

        {/* Filters */}
        <section className="py-8 bg-secondary border-y border-border/20">
          <div className="container mx-auto px-4">
            <div className="flex flex-col gap-6">
              {/* Content Type */}
              <div className="flex gap-2 justify-center">
                {(["all", "video", "photo"] as ContentType[]).map((type) => (
                  <button
                    key={type}
                    onClick={() => setContentType(type)}
                    className={`px-4 py-2 rounded font-display text-sm uppercase tracking-wider transition-all ${
                      contentType === type
                        ? "bg-accent text-accent-foreground"
                        : "bg-primary/50 text-white hover:bg-primary/70"
                    }`}
                  >
                    {type === "all" ? "All Content" : type === "video" ? "Videos" : "Photos"}
                  </button>
                ))}
              </div>

              {/* Body Part Categories */}
              <div className="flex flex-wrap gap-2 justify-center">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setCategory(cat.id as Category)}
                    className={`px-4 py-2 rounded font-body text-sm transition-all ${
                      category === cat.id
                        ? "bg-accent text-accent-foreground"
                        : "bg-primary/50 text-white hover:bg-primary/70"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Workout Grid */}
        <section className="py-16 section-light">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredWorkouts.map((workout) => (
                <div
                  key={workout.id}
                  className="group bg-card rounded-lg overflow-hidden border border-border/20 hover:border-accent/50 transition-all cursor-pointer"
                >
                  <div className="relative aspect-video">
                    <img
                      src={workout.thumbnail}
                      alt={workout.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-primary/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      {workout.type === "video" ? (
                        <div className="w-14 h-14 rounded-full bg-accent flex items-center justify-center">
                          <Play className="w-7 h-7 text-accent-foreground ml-1" />
                        </div>
                      ) : (
                        <div className="w-14 h-14 rounded-full bg-accent flex items-center justify-center">
                          <Image className="w-7 h-7 text-accent-foreground" />
                        </div>
                      )}
                    </div>
                    
                    {/* Badge */}
                    <span className="absolute top-2 left-2 bg-accent text-accent-foreground text-xs px-2 py-1 rounded font-display uppercase">
                      {workout.type}
                    </span>
                    
                    {/* Duration/Count */}
                    <span className="absolute bottom-2 right-2 bg-primary/80 text-primary-foreground text-sm px-2 py-1 rounded font-body">
                      {workout.type === "video" ? workout.duration : `${workout.images} photos`}
                    </span>
                  </div>
                  
                  <div className="p-4">
                    <h3 className="font-display text-lg text-card-foreground group-hover:text-accent transition-colors mb-2">
                      {workout.title}
                    </h3>
                    <div className="flex items-center justify-between">
                      <span className="font-body text-sm text-muted-foreground capitalize">
                        {workout.category.replace("-", " ")}
                      </span>
                      <span className={`font-body text-xs px-2 py-1 rounded ${
                        workout.difficulty === "Beginner" 
                          ? "bg-green-500/20 text-green-400"
                          : workout.difficulty === "Intermediate"
                          ? "bg-yellow-500/20 text-yellow-400"
                          : "bg-accent/20 text-accent"
                      }`}>
                        {workout.difficulty}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredWorkouts.length === 0 && (
              <div className="text-center py-16">
                <p className="font-body text-muted-foreground text-lg">
                  No workouts found matching your filters.
                </p>
              </div>
            )}
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default WorkoutLibrary;