import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Activity, Stethoscope, Microscope, ArrowRight } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Heart,
      title: "Heart Surgery",
      description:
        "Advanced surgical procedures including bypass surgery, valve replacements, and minimally invasive cardiac operations with exceptional success rates.",
      color: "from-rose-500/10 to-rose-500/5",
      iconColor: "text-rose-600 bg-rose-500/10",
    },
    {
      icon: Activity,
      title: "Cardiac Monitoring",
      description:
        "Continuous 24/7 heart rhythm monitoring using state-of-the-art technology for early detection and real-time analysis of cardiac irregularities.",
      color: "from-blue-500/10 to-blue-500/5",
      iconColor: "text-blue-600 bg-blue-500/10",
    },
    {
      icon: Stethoscope,
      title: "Preventive Cardiology",
      description:
        "Comprehensive risk assessment and personalized prevention plans including lifestyle counseling, nutrition guidance, and ongoing health management.",
      color: "from-emerald-500/10 to-emerald-500/5",
      iconColor: "text-emerald-600 bg-emerald-500/10",
    },
    {
      icon: Microscope,
      title: "Diagnostic Testing",
      description:
        "Advanced diagnostic imaging and tests including echocardiography, cardiac CT, stress tests, and nuclear cardiology for precise diagnosis.",
      color: "from-amber-500/10 to-amber-500/5",
      iconColor: "text-amber-600 bg-amber-500/10",
    },
  ];

  return (
    <section id="services" className="scroll-mt-24 py-24 sm:py-32 bg-background relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/3 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-primary/5 rounded-full blur-[100px]" />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        {/* Section header */}
        <div className="mb-16 text-center sm:mb-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-primary mb-6" style={{ fontFamily: 'var(--font-sans)' }}>
            Our Expertise
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-5">
            Comprehensive Cardiac Care
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground leading-relaxed" style={{ fontFamily: 'var(--font-sans)' }}>
            Our team of experienced cardiologists delivers world-class care with
            cutting-edge technology and a patient-first approach.
          </p>
        </div>

        {/* Service cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={service.title}
                className={`group relative overflow-hidden border-0 bg-gradient-to-b ${service.color} shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-2 cursor-pointer`}
              >
                {/* Hover accent line */}
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary/0 via-primary to-primary/0 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />

                <CardContent className="p-7">
                  <div
                    className={`mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl ${service.iconColor} transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg`}
                  >
                    <Icon className="h-7 w-7" />
                  </div>

                  <h3 className="text-xl font-bold text-foreground mb-3" style={{ fontFamily: 'var(--font-serif)' }}>
                    {service.title}
                  </h3>

                  <p className="text-sm text-muted-foreground leading-relaxed mb-5" style={{ fontFamily: 'var(--font-sans)' }}>
                    {service.description}
                  </p>

                  <Button
                    variant="link"
                    className="px-0 font-semibold text-primary group/btn"
                    style={{ fontFamily: 'var(--font-sans)' }}
                  >
                    Learn More
                    <ArrowRight className="h-4 w-4 ml-1 transition-transform duration-300 group-hover/btn:translate-x-1" />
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
