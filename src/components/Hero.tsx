import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-heart.jpg";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Heart Health Care"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/85 to-transparent" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-2xl">
          <div className="mb-6 inline-block">
            <span className="text-sm font-semibold text-muted-foreground tracking-widest uppercase">
              Inspiring Better Health
            </span>
            <div className="h-0.5 w-12 bg-primary mt-2" />
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="text-primary">Healthy heart,</span>
            <br />
            <span className="text-foreground">healthy family</span>
          </h1>

          <p className="text-lg text-muted-foreground mb-10 max-w-xl leading-relaxed">
            Globally harness multimedia based collaboration and idea-sharing with backend products. 
            Continually whiteboard superior opportunities via covalent scenarios.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button size="lg" variant="default">
              Discover More
            </Button>
            <Button size="lg" variant="secondary">
              View Our Services
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
