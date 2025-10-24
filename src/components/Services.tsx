import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Activity, Stethoscope, Microscope } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Heart,
      title: "Heart Surgery",
      description:
        "Uniquely deploy cross-unit benefits with wireless testing procedures. Collaboratively build backward compatible relationships whereas tactical paradigms.",
    },
    {
      icon: Activity,
      title: "Cardiac Monitoring",
      description:
        "Quickly incentivize impactful action items before tactical collaboration and idea-sharing. Monotonically engage intellectual capital through wireless opportunities.",
    },
    {
      icon: Stethoscope,
      title: "Preventive Cardiology",
      description:
        "Globally harness multimedia based collaboration and idea-sharing with backend products. Continually whiteboard superior opportunities via covalent scenarios.",
    },
    {
      icon: Microscope,
      title: "Diagnostic Testing",
      description:
        "Professionally cultivate one-to-one customer service with robust ideas. Dynamically innovate resource-leveling customer service for state of the art standards.",
    },
  ];

  return (
    <section id="services" className="scroll-mt-24 bg-accent py-20 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="mb-12 text-center sm:mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.4em] text-primary sm:text-sm">
            Our Expertise
          </span>
          <h2 className="mt-4 mb-4 text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
            Comprehensive Cardiac Care
          </h2>
          <p className="mx-auto max-w-2xl text-base text-muted-foreground sm:text-lg">
            Our team of experienced cardiologists provides world-class care with
            cutting-edge technology.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Card
                key={service.title}
                className="group flex h-full flex-col border-none bg-card transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <CardHeader>
                  <div className="mb-4 inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    <Icon className="h-7 w-7" />
                  </div>
                  <CardTitle className="text-xl font-bold">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="mb-4 text-muted-foreground leading-relaxed">
                    {service.description}
                  </CardDescription>
                  <Button
                    variant="link"
                    className="px-0 font-semibold text-primary"
                  >
                    Find Out More →
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
