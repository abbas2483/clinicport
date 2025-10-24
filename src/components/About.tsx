import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, Users, Clock, HeartHandshake } from "lucide-react";

const About = () => {
  const stats = [
    {
      icon: Users,
      number: "15,000+",
      label: "Patients Treated",
      description: "Successfully treated patients",
    },
    {
      icon: Award,
      number: "25+",
      label: "Years Experience",
      description: "Of medical excellence",
    },
    {
      icon: Clock,
      number: "24/7",
      label: "Emergency Care",
      description: "Round-the-clock availability",
    },
    {
      icon: HeartHandshake,
      number: "98%",
      label: "Success Rate",
      description: "Patient satisfaction score",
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
    <section id="about" className="scroll-mt-24 bg-background py-20 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Content */}
          <div className="space-y-8">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.4em] text-primary sm:text-sm">
                About Our Center
              </span>
              <h2 className="mt-4 text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
                Leading Heart Care Excellence Since 1999
              </h2>
            </div>

            <div className="space-y-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
              <p>
                Medicare Cardiology Center has been at the forefront of
                cardiovascular medicine for over two decades. Our team of
                world-renowned cardiologists combines cutting-edge technology
                with compassionate care to deliver the best possible outcomes
                for our patients.
              </p>
              <p>
                We specialize in comprehensive cardiac care, from preventive
                screenings to complex surgical procedures. Our multidisciplinary
                approach ensures that every patient receives personalized
                treatment tailored to their unique needs and medical history.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-foreground">
                Our Specializations
              </h3>
              <div className="flex flex-wrap gap-2">
                {achievements.map((achievement) => (
                  <Badge
                    key={achievement}
                    variant="secondary"
                    className="px-3 py-1 text-sm"
                  >
                    {achievement}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Button size="lg" className="w-full sm:w-auto">
                Meet Our Team
              </Button>
              <Button
                size="lg"
                variant="secondary"
                className="w-full sm:w-auto"
              >
                Our Facilities
              </Button>
            </div>
          </div>

          {/* Right Content - Stats */}
          <div className="grid gap-6 sm:grid-cols-2">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <Card
                  key={stat.label}
                  className="group border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <CardContent className="p-6 text-center">
                    <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                      <Icon className="h-8 w-8" />
                    </div>
                    <div className="mb-2 text-3xl font-bold text-foreground">
                      {stat.number}
                    </div>
                    <div className="mb-1 text-lg font-semibold text-foreground">
                      {stat.label}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {stat.description}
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
