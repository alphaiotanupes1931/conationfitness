import React, { useState } from "react";
import { Dumbbell, Search } from "lucide-react";
import { Link } from "react-router-dom";

type Exercise = {
  id: string;
  title: string;
  category: string;
  muscleGroups: string[];
  sketchfabUrl: string;
  instructions: string[];
};

const EXERCISES: Exercise[] = [
  {
    id: "barbell-bench-press",
    title: "Barbell Bench Press",
    category: "Chest",
    muscleGroups: ["Chest", "Triceps", "Shoulders"],
    sketchfabUrl:
      "https://sketchfab.com/models/4f340552dd9b4f428ef51a64888fd13e/embed?autostart=1&transparent=1&ui_animations=0&ui_infos=0&ui_stop=0&ui_inspector=0&ui_watermark_link=0&ui_watermark=0&ui_ar=0&ui_help=0&ui_settings=0&ui_vr=0&ui_fullscreen=0&ui_annotations=0",
    instructions: [
      "Lie flat on the bench with feet planted firmly on the floor and eyes aligned under the barbell.",
      "Grip the bar slightly wider than shoulder-width with wrists straight and forearms vertical.",
      "Unrack the bar and position it directly over your chest with arms fully extended.",
      "Lower the bar in a controlled motion to mid-chest, keeping elbows at a 45-degree angle.",
      "Press the bar back up explosively while maintaining tight shoulder blades and core engagement.",
      "Lock out arms at the top and repeat for desired reps."
    ],
  },
  {
    id: "barbell-squat",
    title: "Barbell Squat",
    category: "Legs",
    muscleGroups: ["Quads", "Glutes", "Hamstrings"],
    sketchfabUrl:
      "https://sketchfab.com/models/11c53f93e3624519afb193ab34e35d01/embed?autostart=1&camera=0&transparent=1&ui_animations=0&ui_infos=0&ui_stop=0&ui_inspector=0&ui_watermark_link=0&ui_watermark=0&ui_ar=0&ui_help=0&ui_settings=0&ui_vr=0&ui_fullscreen=0&ui_annotations=0",
    instructions: [
      "Position the barbell on your upper traps with feet shoulder-width apart, toes slightly pointed out.",
      "Engage your core, take a deep breath, and brace your entire midsection.",
      "Initiate the descent by pushing hips back and bending knees simultaneously.",
      "Lower until thighs are parallel to the ground or slightly below, keeping chest up and knees tracking over toes.",
      "Drive through your heels and midfoot to stand back up, maintaining a tight core throughout.",
      "Exhale at the top and repeat for desired reps."
    ],
  },
  {
    id: "leg-press",
    title: "Leg Press",
    category: "Legs",
    muscleGroups: ["Quads", "Glutes", "Hamstrings"],
    sketchfabUrl:
      "https://sketchfab.com/models/bc1dd40071da4bbcb16947da6bc2b6c4/embed?autostart=1&camera=0&transparent=1&ui_animations=0&ui_infos=0&ui_stop=0&ui_inspector=0&ui_watermark_link=0&ui_watermark=0&ui_ar=0&ui_help=0&ui_settings=0&ui_vr=0&ui_fullscreen=0&ui_annotations=0",
    instructions: [
      "Sit in the leg press machine with your back flat against the padded support.",
      "Place feet hip to shoulder-width apart on the platform with toes slightly pointed outward.",
      "Release the safety handles and extend your legs without locking out your knees.",
      "Lower the platform by bending your knees until they reach about 90 degrees.",
      "Push through your heels to press the platform back up to the starting position.",
      "Keep your lower back pressed against the pad throughout the entire movement."
    ],
  },
  {
    id: "deadlift",
    title: "Conventional Deadlift",
    category: "Back",
    muscleGroups: ["Back", "Glutes", "Hamstrings"],
    sketchfabUrl:
      "https://sketchfab.com/models/2aff1c3f0145403583a4e14655637d91/embed?autostart=1&camera=0&transparent=1&ui_animations=0&ui_infos=0&ui_stop=0&ui_inspector=0&ui_watermark_link=0&ui_watermark=0&ui_ar=0&ui_help=0&ui_settings=0&ui_vr=0&ui_fullscreen=0&ui_annotations=0",
    instructions: [
      "Stand with feet hip-width apart, barbell over midfoot, shins almost touching the bar.",
      "Hinge at hips and grip the bar just outside your legs with hands shoulder-width apart.",
      "Drop hips slightly, chest up, shoulders back, and engage your lats by 'bending the bar'.",
      "Take a deep breath, brace your core, and push through the floor with your legs to lift the bar.",
      "Keep the bar close to your body as you extend hips and knees simultaneously.",
      "Stand fully upright at the top, then lower the bar with control by pushing hips back first."
    ],
  },
  {
    id: "crunch",
    title: "Bodyweight Crunch",
    category: "Core",
    muscleGroups: ["Abs", "Core"],
    sketchfabUrl:
      "https://sketchfab.com/models/b70eb4054ba946ad91eeec0a63145d02/embed?autostart=1&camera=0&transparent=1&ui_animations=0&ui_infos=0&ui_stop=0&ui_inspector=0&ui_watermark_link=0&ui_watermark=0&ui_ar=0&ui_help=0&ui_settings=0&ui_vr=0&ui_fullscreen=0&ui_annotations=0",
    instructions: [
      "Lie flat on your back with knees bent and feet flat on the floor, hip-width apart.",
      "Place your hands behind your head with elbows pointed out to the sides.",
      "Engage your core and lift your shoulder blades off the ground by contracting your abs.",
      "Exhale as you crunch up, focusing on using your abdominal muscles rather than pulling on your neck.",
      "Hold the contraction at the top for a brief moment while keeping lower back pressed to the floor.",
      "Slowly lower back down with control and repeat for desired reps."
    ],
  },
];

export const AIAvatarTrainer = () => {
  const [selectedExercise, setSelectedExercise] = useState(EXERCISES[0]);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredExercises = EXERCISES.filter(
    (exercise) =>
      exercise.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      exercise.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      exercise.muscleGroups.some((muscle) =>
        muscle.toLowerCase().includes(searchQuery.toLowerCase())
      )
  );

  return (
    <section className="py-24 section-dark overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="font-display text-accent text-lg tracking-[0.2em] mb-4">
            AI POWERED
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-primary-foreground mb-6">
            MEET YOUR
            <br />
            <span className="text-accent">VIRTUAL COACH</span>
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our exercise library with interactive 3D demonstrations.
            Click any exercise to see proper form and muscle engagement.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* LEFT: Exercise List with Search */}
          <div className="relative order-2 lg:order-1">
            <div className="relative max-w-md mx-auto lg:mx-0">
              {/* Glowing background */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-accent/5 to-transparent rounded-3xl blur-3xl" />

              <div className="relative z-10 rounded-3xl border-2 border-accent/30 bg-gradient-to-br from-primary/40 to-secondary/20 p-6 md:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-accent/20 border border-accent/50 flex items-center justify-center">
                    <Dumbbell className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <p className="font-display text-accent text-sm tracking-[0.2em]">
                      EXERCISE LIBRARY
                    </p>
                    <h3 className="font-display text-2xl text-primary-foreground">
                      Select Movement
                    </h3>
                  </div>
                </div>

                {/* Search Bar */}
                <div className="mb-6">
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Search exercises..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 rounded-xl border border-accent/30 bg-black/30 text-primary-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent/60 focus:ring-2 focus:ring-accent/20"
                    />
                  </div>
                </div>

                {/* Exercise List */}
                <div className="space-y-3 max-h-96 overflow-y-auto custom-scrollbar">
                  {filteredExercises.length > 0 ? (
                    filteredExercises.map((exercise) => {
                      const isActive = selectedExercise.id === exercise.id;

                      return (
                        <button
                          key={exercise.id}
                          onClick={() => setSelectedExercise(exercise)}
                          className={[
                            "w-full text-left rounded-xl border px-5 py-4 transition-all duration-300",
                            isActive
                              ? "border-accent/60 bg-accent/20 shadow-lg shadow-accent/10"
                              : "border-accent/20 bg-black/20 hover:bg-black/30 hover:border-accent/40",
                          ].join(" ")}
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                              <p className="font-display text-lg text-primary-foreground mb-1">
                                {exercise.title}
                              </p>
                              <p className="font-body text-accent text-sm mb-2">
                                {exercise.category}
                              </p>
                              <div className="flex flex-wrap gap-2">
                                {exercise.muscleGroups.map((muscle, idx) => (
                                  <span
                                    key={idx}
                                    className="inline-block px-2 py-1 rounded-md bg-accent/10 border border-accent/30 font-body text-xs text-muted-foreground"
                                  >
                                    {muscle}
                                  </span>
                                ))}
                              </div>
                            </div>

                            {isActive && (
                              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-accent">
                                <div className="w-2 h-2 bg-primary-foreground rounded-full animate-pulse" />
                              </div>
                            )}
                          </div>
                        </button>
                      );
                    })
                  ) : (
                    <div className="text-center py-8">
                      <p className="font-body text-muted-foreground">
                        No exercises found matching "{searchQuery}"
                      </p>
                    </div>
                  )}
                </div>

                {/* Features */}
                <div className="mt-8 pt-6 border-t border-accent/20">
                  <ul className="space-y-3">
                    {[
                      "Interactive 3D demonstrations",
                      "Muscle group visualization",
                      "Proper form guidance",
                      "AI coaching coming soon",
                    ].map((feature, index) => (
                      <li
                        key={index}
                        className="flex items-center gap-3 font-body text-muted-foreground text-sm"
                      >
                        <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <div className="mt-8">
                  <Link
                    to="/contact"
                    className="btn-accent w-full text-center block"
                  >
                    Start Training
                  </Link>
                </div>

                {/* Privacy Disclaimer */}
                <div className="mt-6 pt-4 border-t border-accent/20">
                  <p className="font-display text-accent text-[10px] tracking-wider mb-2">
                    PRIVACY & DATA NOTICE
                  </p>
                  <ul className="space-y-1">
                    <li className="font-body text-xs text-muted-foreground flex items-start gap-2">
                      <span className="text-accent mt-1">•</span>
                      Your personal information is not stored
                    </li>
                    <li className="font-body text-xs text-muted-foreground flex items-start gap-2">
                      <span className="text-accent mt-1">•</span>
                      Your data will never be sold to third parties
                    </li>
                    <li className="font-body text-xs text-muted-foreground flex items-start gap-2">
                      <span className="text-accent mt-1">•</span>
                      Information is used only to generate personalized workouts
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: 3D Model Display */}
          <div className="relative order-1 lg:order-2">
            <div className="relative max-w-md mx-auto lg:mx-0 lg:ml-auto">
              {/* Glowing background */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/30 via-accent/10 to-transparent rounded-3xl blur-3xl" />

              {/* 3D Model Container */}
              <div className="relative z-10">
                <div className="relative rounded-3xl overflow-hidden border-2 border-accent/30 bg-transparent">
                  {/* Sketchfab iframe with transparent background */}
                  <div className="sketchfab-embed-wrapper aspect-square">
                    <iframe
                      key={selectedExercise.id}
                      title={selectedExercise.title}
                      frameBorder="0"
                      allowFullScreen
                      mozallowfullscreen="true"
                      webkitallowfullscreen="true"
                      allow="autoplay; fullscreen; xr-spatial-tracking"
                      xr-spatial-tracking="true"
                      execution-while-out-of-viewport="true"
                      execution-while-not-rendered="true"
                      web-share="true"
                      src={selectedExercise.sketchfabUrl}
                      className="w-full h-full"
                      style={{
                        border: "none",
                        background: "transparent",
                      }}
                    />
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-primary/10 pointer-events-none" />
                </div>

                {/* Exercise Info Overlay */}
                <div className="mt-6 rounded-2xl border-2 border-accent/30 bg-gradient-to-br from-primary/60 to-secondary/30 p-6 backdrop-blur-sm">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <p className="font-display text-accent text-xs tracking-[0.2em] mb-1">
                        NOW VIEWING
                      </p>
                      <h4 className="font-display text-2xl text-primary-foreground">
                        {selectedExercise.title}
                      </h4>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {selectedExercise.muscleGroups.map((muscle, idx) => (
                      <span
                        key={idx}
                        className="inline-block px-3 py-1.5 rounded-lg bg-accent/20 border border-accent/40 font-body text-sm text-primary-foreground"
                      >
                        {muscle}
                      </span>
                    ))}
                  </div>

                  {/* Exercise Instructions */}
                  <div className="pt-6 border-t border-accent/20">
                    <p className="font-display text-accent text-xs tracking-[0.2em] mb-3">
                      HOW TO PERFORM
                    </p>
                    <ol className="space-y-3">
                      {selectedExercise.instructions.map((instruction, idx) => (
                        <li key={idx} className="flex gap-3">
                          <div className="flex-shrink-0 w-6 h-6 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center">
                            <span className="font-display text-xs text-accent">
                              {idx + 1}
                            </span>
                          </div>
                          <p className="font-body text-sm text-muted-foreground leading-relaxed pt-0.5">
                            {instruction}
                          </p>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Scrollbar Styles */}
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.2);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: var(--accent);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: var(--accent);
          opacity: 0.8;
        }
      `}</style>
    </section>
  );
};