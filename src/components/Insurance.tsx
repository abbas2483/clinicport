import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Shield, CreditCard, Phone, ArrowRight, Heart, Star, Building } from "lucide-react";
import { Link } from "react-router-dom";

const Insurance = () => {
  const providers = [
    { name: "Blue Cross Blue Shield", type: "PPO / HMO", coverage: "Full Coverage", popular: true },
    { name: "Aetna", type: "PPO / EPO", coverage: "Full Coverage", popular: true },
    { name: "UnitedHealthcare", type: "PPO / HMO", coverage: "Full Coverage", popular: true },
    { name: "Cigna", type: "PPO", coverage: "Full Coverage", popular: false },
    { name: "Medicare", type: "Part A & B", coverage: "Standard Coverage", popular: true },
    { name: "Medicaid", type: "Standard", coverage: "Basic Coverage", popular: false },
    { name: "Humana", type: "PPO / HMO", coverage: "Full Coverage", popular: false },
    { name: "Kaiser Permanente", type: "HMO", coverage: "Full Coverage", popular: false },
  ];

  const services = [
    { name: "Initial Consultation", price: "$150 - $250", description: "Comprehensive initial cardiac evaluation" },
    { name: "ECG / EKG Testing", price: "$50 - $100", description: "Basic heart rhythm testing and analysis" },
    { name: "Echocardiography", price: "$200 - $500", description: "Ultrasound imaging of the heart" },
    { name: "Stress Test", price: "$200 - $400", description: "Exercise or pharmacological stress testing" },
    { name: "Cardiac CT Scan", price: "$300 - $800", description: "Advanced cardiac imaging" },
    { name: "Holter Monitor (24hr)", price: "$150 - $300", description: "Extended heart rhythm monitoring" },
  ];

  const paymentOptions = [
    { icon: CreditCard, title: "Credit & Debit Cards", description: "All major cards accepted" },
    { icon: Building, title: "Payment Plans", description: "Interest-free financing available" },
    { icon: Shield, title: "Insurance Billing", description: "Direct insurance billing" },
    { icon: Heart, title: "Financial Assistance", description: "For qualifying patients" },
  ];

  return (
    <section id="insurance" className="scroll-mt-24 py-24 sm:py-32 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/3 rounded-full blur-[120px]" />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        {/* Accepted Providers */}
        <div className="mb-24">
          <div className="mb-16 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-primary mb-6" style={{ fontFamily: 'var(--font-sans)' }}>
              Accepted Insurance
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-5">
              Insurance Plans We Accept
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground leading-relaxed" style={{ fontFamily: 'var(--font-sans)' }}>
              We work with most major insurance providers to ensure accessible cardiac care.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {providers.map((provider) => (
              <Card key={provider.name} className={`group border-0 shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-1 overflow-hidden relative ${provider.popular ? 'bg-card' : 'bg-card/80'}`}>
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary/0 via-primary/30 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <CardContent className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <Shield className="h-8 w-8 text-primary/60" />
                    {provider.popular && (
                      <Badge className="text-[10px] rounded-full bg-primary/10 text-primary hover:bg-primary/10 border-0">Popular</Badge>
                    )}
                  </div>
                  <h3 className="font-bold text-foreground mb-1 text-sm" style={{ fontFamily: 'var(--font-sans)' }}>{provider.name}</h3>
                  <p className="text-xs text-muted-foreground mb-1" style={{ fontFamily: 'var(--font-sans)' }}>{provider.type}</p>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle className="h-3.5 w-3.5 text-emerald-500" />
                    <span className="text-xs text-emerald-600 font-medium" style={{ fontFamily: 'var(--font-sans)' }}>{provider.coverage}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Service Pricing */}
        <div className="mb-24">
          <div className="mb-16 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-primary mb-6" style={{ fontFamily: 'var(--font-sans)' }}>
              Transparent Pricing
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-5">
              Service Pricing Guide
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground leading-relaxed" style={{ fontFamily: 'var(--font-sans)' }}>
              Transparent pricing for our most common cardiac services. Actual costs may vary based on insurance coverage.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Card key={service.name} className="group border-0 bg-card shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-1 overflow-hidden relative">
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary/0 via-primary/30 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <CardContent className="p-6">
                  <h3 className="font-bold text-foreground mb-1" style={{ fontFamily: 'var(--font-serif)' }}>{service.name}</h3>
                  <p className="text-sm text-muted-foreground mb-3" style={{ fontFamily: 'var(--font-sans)' }}>{service.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold gradient-text" style={{ fontFamily: 'var(--font-sans)' }}>{service.price}</span>
                    <Badge variant="secondary" className="rounded-full text-xs">Out-of-pocket</Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Payment Options */}
        <div>
          <div className="mb-16 text-center">
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-5">
              Payment Options
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-14">
            {paymentOptions.map((option) => {
              const Icon = option.icon;
              return (
                <Card key={option.title} className="group border-0 bg-card shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-1">
                  <CardContent className="p-6 text-center">
                    <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/8 text-primary group-hover:scale-110 transition-transform duration-300">
                      <Icon className="h-7 w-7" />
                    </div>
                    <h3 className="font-bold text-foreground mb-1" style={{ fontFamily: 'var(--font-sans)' }}>{option.title}</h3>
                    <p className="text-sm text-muted-foreground" style={{ fontFamily: 'var(--font-sans)' }}>{option.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Billing Help CTA */}
          <div className="text-center">
            <Card className="border-0 bg-gradient-to-r from-primary/5 to-primary/10 shadow-card inline-block">
              <CardContent className="p-10">
                <Phone className="h-10 w-10 mx-auto mb-4 text-primary" />
                <h3 className="text-2xl font-bold text-foreground mb-3">
                  Need Billing Assistance?
                </h3>
                <p className="text-muted-foreground max-w-md mx-auto mb-6" style={{ fontFamily: 'var(--font-sans)' }}>
                  Our billing team is here to help with insurance verification, claims, and payment plans.
                </p>
                <Button asChild size="lg" className="rounded-full px-8 font-semibold shadow-lg shadow-primary/20">
                  <Link to="/contact">
                    Contact Billing Team
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Insurance;
