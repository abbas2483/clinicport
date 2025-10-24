import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, CreditCard, Shield, FileText, Phone } from "lucide-react";

const Insurance = () => {
  const insuranceProviders = [
    "Blue Cross Blue Shield",
    "Aetna",
    "Cigna",
    "UnitedHealthcare",
    "Medicare",
    "Medicaid",
    "Humana",
    "Kaiser Permanente",
  ];

  const services = [
    {
      category: "Consultation Services",
      items: [
        { name: "Initial Consultation", price: "$250", covered: true },
        { name: "Follow-up Visit", price: "$150", covered: true },
        { name: "Emergency Consultation", price: "$400", covered: true },
        { name: "Telemedicine Consultation", price: "$100", covered: false },
      ],
    },
    {
      category: "Diagnostic Tests",
      items: [
        { name: "ECG/EKG", price: "$150", covered: true },
        { name: "Echocardiogram", price: "$450", covered: true },
        { name: "Stress Test", price: "$600", covered: true },
        { name: "Heart CT Scan", price: "$1,200", covered: true },
      ],
    },
    {
      category: "Procedures",
      items: [
        { name: "Cardiac Catheterization", price: "$3,500", covered: true },
        { name: "Angioplasty", price: "$8,000", covered: true },
        { name: "Pacemaker Installation", price: "$15,000", covered: true },
        { name: "Heart Surgery", price: "Variable", covered: true },
      ],
    },
  ];

  const paymentOptions = [
    {
      icon: CreditCard,
      title: "Flexible Payment Plans",
      description:
        "0% interest financing options available for qualifying patients",
    },
    {
      icon: Shield,
      title: "Insurance Pre-Authorization",
      description:
        "We handle all insurance paperwork and pre-authorization requests",
    },
    {
      icon: FileText,
      title: "Transparent Pricing",
      description:
        "No hidden fees - all costs discussed upfront with detailed estimates",
    },
  ];

  return (
    <section id="insurance" className="scroll-mt-24 bg-accent py-20 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="mb-12 text-center sm:mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.4em] text-primary sm:text-sm">
            Insurance & Billing
          </span>
          <h2 className="mt-4 mb-4 text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
            Affordable Heart Care for Everyone
          </h2>
          <p className="mx-auto max-w-2xl text-base text-muted-foreground sm:text-lg">
            We accept most major insurance plans and offer flexible payment
            options to ensure everyone has access to quality cardiac care.
          </p>
        </div>

        {/* Insurance Providers */}
        <div className="mb-12">
          <h3 className="mb-6 text-center text-2xl font-semibold text-foreground">
            Accepted Insurance Plans
          </h3>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {insuranceProviders.map((provider) => (
              <div
                key={provider}
                className="rounded-lg bg-card p-4 text-center shadow-sm transition-all duration-300 hover:shadow-md"
              >
                <p className="text-sm font-medium text-foreground">
                  {provider}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              Don't see your insurance?{" "}
              <span className="text-primary">Contact us</span> - we may still be
              able to help
            </p>
          </div>
        </div>

        {/* Service Pricing */}
        <div className="mb-12 grid gap-8 lg:grid-cols-3">
          {services.map((serviceGroup) => (
            <Card key={serviceGroup.category} className="border-border bg-card">
              <CardHeader>
                <CardTitle className="text-xl">
                  {serviceGroup.category}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {serviceGroup.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2">
                      <Check
                        className={`h-4 w-4 ${
                          item.covered ? "text-green-500" : "text-gray-400"
                        }`}
                      />
                      <span className="text-sm text-foreground">
                        {item.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{item.price}</span>
                      {item.covered && (
                        <Badge variant="secondary" className="text-xs">
                          Covered
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Payment Options */}
        <div className="mb-12 grid gap-6 md:grid-cols-3">
          {paymentOptions.map((option) => {
            const Icon = option.icon;
            return (
              <Card
                key={option.title}
                className="border-border bg-card text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <CardContent className="p-6">
                  <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-foreground">
                    {option.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {option.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Call to Action */}
        <Card className="border-primary/20 bg-gradient-to-r from-primary/5 to-primary/10">
          <CardContent className="p-8 text-center">
            <Phone className="mx-auto mb-4 h-12 w-12 text-primary" />
            <h3 className="mb-2 text-2xl font-bold text-foreground">
              Need Help with Insurance or Billing?
            </h3>
            <p className="mb-6 text-muted-foreground">
              Our dedicated billing team is here to help you understand your
              coverage and payment options. Call us for a free insurance
              verification.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center sm:gap-4">
              <Button size="lg" className="w-full sm:w-auto">
                Call Insurance Team
              </Button>
              <Button
                size="lg"
                variant="secondary"
                className="w-full sm:w-auto"
              >
                Get Cost Estimate
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Insurance;
