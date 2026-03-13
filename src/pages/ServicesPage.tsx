import Navigation from "@/components/Navigation";
import Services from "@/components/Services";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Activity, Stethoscope, Microscope, Shield, ArrowRight, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const ServicesPage = () => {
  const detailedServices = [
    { icon: Heart, title: "Preventive Heart Screening", description: "Comprehensive annual screening packages for early detection and risk assessment.", color: "text-rose-600 bg-rose-500/10" },
    { icon: Activity, title: "Cardiac Rehabilitation", description: "Structured rehabilitation programs for post-surgery and cardiac event recovery.", color: "text-blue-600 bg-blue-500/10" },
    { icon: Shield, title: "Pediatric Cardiology", description: "Specialized cardiac care for infants, children, and adolescents.", color: "text-emerald-600 bg-emerald-500/10" },
    { icon: Microscope, title: "Nuclear Cardiology", description: "Advanced nuclear imaging for precise cardiac function assessment.", color: "text-amber-600 bg-amber-500/10" },
    { icon: Stethoscope, title: "Cardiac Consultation", description: "Expert consultations including second opinions from board-certified cardiologists.", color: "text-purple-600 bg-purple-500/10" },
    { icon: Heart, title: "Heart Transplant Services", description: "Comprehensive evaluation, surgery, and post-transplant management.", color: "text-pink-600 bg-pink-500/10" },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero */}
      <section className="pt-24 pb-16 bg-gradient-to-b from-muted/50 to-background relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[120px]" />
        <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="text-center py-16">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-primary mb-6" style={{ fontFamily: 'var(--font-sans)' }}>
              Our Services
            </span>
            <h1 className="text-5xl sm:text-6xl font-bold text-foreground mb-6">
              Comprehensive Cardiac Services
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed" style={{ fontFamily: 'var(--font-sans)' }}>
              From preventive screenings to complex surgical procedures, we offer a complete range of cardiac care services.
            </p>
          </div>
        </div>
      </section>

      <Services />

      {/* Additional Services */}
      <section className="py-24 sm:py-32 bg-muted/30">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="mb-16 text-center">
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-5">Additional Specialties</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto" style={{ fontFamily: 'var(--font-sans)' }}>
              Explore our full range of specialized cardiac services.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {detailedServices.map((service) => {
              const Icon = service.icon;
              return (
                <Card key={service.title} className="group border-0 bg-card shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-1 overflow-hidden relative">
                  <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary/0 via-primary to-primary/0 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                  <CardContent className="p-7">
                    <div className={`mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl ${service.color} transition-transform duration-300 group-hover:scale-110`}>
                      <Icon className="h-7 w-7" />
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-2" style={{ fontFamily: 'var(--font-serif)' }}>{service.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: 'var(--font-sans)' }}>{service.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="mt-14 text-center">
            <Button asChild size="lg" className="rounded-full px-8 font-semibold shadow-lg shadow-primary/20">
              <Link to="/contact">
                Schedule a Consultation
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServicesPage;
