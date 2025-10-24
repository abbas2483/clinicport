import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, MapPin, Mail, Clock } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: "Call Us",
      details: ["0-800-777-2331", "Available 24/7"],
    },
    {
      icon: MapPin,
      title: "Visit Us",
      details: ["27th Avenue", "New York, W2 3XE"],
    },
    {
      icon: Mail,
      title: "Email Us",
      details: ["info@medicare.com", "support@medicare.com"],
    },
    {
      icon: Clock,
      title: "Working Hours",
      details: ["Mon - Fri: 8AM - 8PM", "Sat - Sun: 9AM - 5PM"],
    },
  ];

  return (
    <section id="contact" className="scroll-mt-24 bg-background py-20 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="mb-12 text-center sm:mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.4em] text-primary sm:text-sm">
            Get In Touch
          </span>
          <h2 className="mt-4 mb-4 text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
            Contact Our Team
          </h2>
          <p className="mx-auto max-w-2xl text-base text-muted-foreground sm:text-lg">
            Contact us to get a dedicated doctor for your issues. We're here to
            help you maintain a healthy heart.
          </p>
        </div>

        <div className="mb-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {contactInfo.map((item) => {
            const Icon = item.icon;
            return (
              <Card
                key={item.title}
                className="flex h-full flex-col text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <CardContent className="flex flex-1 flex-col items-center gap-3 px-6 py-8">
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">
                    {item.title}
                  </h3>
                  <div className="space-y-1">
                    {item.details.map((detail) => (
                      <p
                        key={`${item.title}-${detail}`}
                        className="text-sm text-muted-foreground sm:text-base"
                      >
                        {detail}
                      </p>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="text-center">
          <Button size="lg" className="w-full shadow-xl sm:w-auto">
            Schedule an Appointment
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Contact;
