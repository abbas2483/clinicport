import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Heart, Shield, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-heart.jpg";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Heart Health Care"
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/60" />
      </div>

      {/* Decorative blobs */}
      <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-primary/8 rounded-full blur-[100px] animate-pulse-soft" />
      <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-primary/5 rounded-full blur-[120px] animate-pulse-soft delay-700" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 py-32 md:py-0">
        <div className="max-w-2xl space-y-8">
          {/* Badge */}
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-primary">
              <Heart className="h-3.5 w-3.5 animate-heartbeat" />
              Inspiring Better Heart Health
            </span>
          </div>

          {/* Heading */}
          <h1 className="animate-fade-up delay-100 text-5xl sm:text-6xl md:text-7xl font-bold leading-[1.1] tracking-tight text-foreground">
            <span className="gradient-text">Healthy heart,</span>
            <br />
            <span>healthy family</span>
          </h1>

          {/* Subtext */}
          <p className="animate-fade-up delay-200 max-w-lg text-lg leading-relaxed text-muted-foreground" style={{ fontFamily: 'var(--font-sans)' }}>
            Experience world-class cardiac care with board-certified
            cardiologists who combine expertise with compassion. Your heart
            health is in the best hands.
          </p>

          {/* CTA Buttons */}
          <div className="animate-fade-up delay-300 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Button
              asChild
              size="lg"
              className="rounded-full px-8 font-semibold shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/35 transition-all duration-300 hover:-translate-y-0.5 text-base"
            >
              <Link to="/contact">
                Book Appointment
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full px-8 font-semibold border-foreground/15 hover:bg-foreground/5 transition-all duration-300 text-base"
            >
              <Link to="/services">
                View Our Services
              </Link>
            </Button>
          </div>

          {/* Trust badges */}
          <div className="animate-fade-up delay-500 flex flex-wrap gap-6 pt-4">
            {[
              { icon: Shield, label: "Board Certified" },
              { icon: Clock, label: "24/7 Emergency" },
              { icon: Heart, label: "15,000+ Patients" },
            ].map((badge) => {
              const Icon = badge.icon;
              return (
                <div key={badge.label} className="flex items-center gap-2 text-sm text-muted-foreground" style={{ fontFamily: 'var(--font-sans)' }}>
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                    <Icon className="h-4 w-4 text-primary" />
                  </div>
                  <span className="font-medium">{badge.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  );
};

export default Hero;
