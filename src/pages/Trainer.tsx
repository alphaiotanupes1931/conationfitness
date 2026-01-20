import TrainerCanvas from "@/components/TrainerCanvas";

export default function Trainer() {
  return (
    <div className="min-h-screen section-dark py-16">
      <div className="container mx-auto px-4">
        <h1 className="font-display text-4xl text-primary-foreground mb-6">
          Virtual Trainer Demo
        </h1>
        <div className="rounded-2xl border border-accent/20 overflow-hidden bg-black/20">
          <div className="h-[520px]">
            <TrainerCanvas />
          </div>
        </div>
      </div>
    </div>
  );
}
