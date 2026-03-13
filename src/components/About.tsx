import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, Users, Clock, HeartHandshake, ArrowRight, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

const About = () => {
  const stats = [
    {
      icon: Users,
      number: "15,000+",
      label: "Patients Treated",
    },
    {
      icon: Award,
      number: "25+",
      label: "Years Experience",
    },
    {
      icon: Clock,
      number: "24/7",
      label: "Emergency Care",
    },
    {
      icon: HeartHandshake,
      number: "98%",
      label: "Success Rate",
    },
  ];

  const achievements = [
    "Board-certified cardiologists",
    "State-of-the-art cardiac catheterization lab",
    "Advanced echocardiography services",
    "Comprehensive heart failure management",
    "Preventive cardiology programs",
  ];

  return (
    <section id="about" className="scroll-mt-24 py-24 sm:py-32 bg-muted/30 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-1/2 -right-32 w-96 h-96 bg-primary/5 rounded-full blur-[100px]" />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-primary mb-5" style={{ fontFamily: 'var(--font-sans)' }}>
                About Our Center
              </span>
              <h2 className="text-4xl sm:text-5xl font-bold text-foreground leading-tight">
                Leading Heart Care Excellence Since{" "}
                <span className="gradient-text">1999</span>
              </h2>
            </div>

            <div className="space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg" style={{ fontFamily: 'var(--font-sans)' }}>
              <p>
                Medicare Cardiology Center has been at the forefront of
                cardiovascular medicine for over two decades. Our team of
                world-renowned cardiologists combines cutting-edge technology
                with compassionate care to deliver the best possible outcomes.
              </p>
              <p>
                We specialize in comprehensive cardiac care, from preventive
                screenings to complex surgical procedures, ensuring every patient
                receives personalized treatment tailored to their unique needs.
              </p>
            </div>

            {/* Specializations as check marks */}
            <div className="space-y-3">
              {achievements.map((achievement) => (
                <div key={achievement} className="flex items-center gap-3" style={{ fontFamily: 'var(--font-sans)' }}>
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10">
                    <CheckCircle className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-sm font-medium text-foreground">{achievement}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:gap-4 pt-2">
              <Button asChild size="lg" className="rounded-full px-7 font-semibold shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 hover:-translate-y-0.5">
                <Link to="/doctors">
                  Meet Our Team
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full px-7 font-semibold">
                <Link to="/about">
                  Learn More
                </Link>
              </Button>
            </div>
          </div>

          {/* Right Content - Stats Grid */}
          <div className="grid gap-5 sm:grid-cols-2">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card
                  key={stat.label}
                  className="group border-0 bg-card shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-1 overflow-hidden relative"
                >
                  {/* Subtle gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/3 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <CardContent className="relative p-7 text-center">
                    <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/8 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                      <Icon className="h-8 w-8" />
                    </div>
                    <div className="mb-1 text-3xl font-bold text-foreground" style={{ fontFamily: 'var(--font-sans)' }}>
                      {stat.number}
                    </div>
                    <div className="text-sm font-medium text-muted-foreground" style={{ fontFamily: 'var(--font-sans)' }}>
                      {stat.label}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
