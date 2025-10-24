import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-heart.jpg";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16 sm:pb-24 md:pt-32 scroll-mt-24"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Heart Health Care"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/85 to-background/70 md:bg-gradient-to-r md:to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl space-y-8">
          <div className="inline-block">
            <span className="text-xs font-semibold uppercase tracking-[0.4em] text-muted-foreground sm:text-sm">
              Inspiring Better Health
            </span>
            <div className="mt-2 h-0.5 w-10 bg-primary sm:w-12" />
          </div>

          <h1 className="text-4xl font-bold leading-tight text-foreground sm:text-5xl md:text-7xl">
            <span className="text-primary">Healthy heart,</span>
            <br />
            <span>healthy family</span>
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Globally harness multimedia based collaboration and idea-sharing
            with backend products. Continually whiteboard superior opportunities
            via covalent scenarios.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Button size="lg" variant="default" className="w-full sm:w-auto">
              Discover More
            </Button>
            <Button size="lg" variant="secondary" className="w-full sm:w-auto">
              View Our Services
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
