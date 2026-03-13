import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, MapPin, Mail, Clock, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Contact = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: "Call Us",
      details: ["0-800-777-2331", "Available 24/7"],
      color: "text-rose-600 bg-rose-500/10",
    },
    {
      icon: MapPin,
      title: "Visit Us",
      details: ["27th Avenue", "New York, W2 3XE"],
      color: "text-blue-600 bg-blue-500/10",
    },
    {
      icon: Mail,
      title: "Email Us",
      details: ["info@medicare.com", "support@medicare.com"],
      color: "text-emerald-600 bg-emerald-500/10",
    },
    {
      icon: Clock,
      title: "Working Hours",
      details: ["Mon - Fri: 8AM - 8PM", "Sat - Sun: 9AM - 5PM"],
      color: "text-amber-600 bg-amber-500/10",
    },
  ];

  return (
    <section id="contact" className="scroll-mt-24 py-24 sm:py-32 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/3 rounded-full blur-[150px]" />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="mb-16 text-center sm:mb-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-primary mb-6" style={{ fontFamily: 'var(--font-sans)' }}>
            Get In Touch
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-5">
            Contact Our Team
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground leading-relaxed" style={{ fontFamily: 'var(--font-sans)' }}>
            Contact us to get a dedicated doctor for your issues. We're here to
            help you maintain a healthy heart.
          </p>
        </div>

        <div className="mb-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {contactInfo.map((item) => {
            const Icon = item.icon;
            return (
              <Card
                key={item.title}
                className="group border-0 bg-card shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-2 overflow-hidden relative"
              >
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary/0 via-primary to-primary/0 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                <CardContent className="flex flex-col items-center gap-4 p-7 text-center">
                  <div className={`inline-flex h-16 w-16 items-center justify-center rounded-2xl ${item.color} transition-all duration-300 group-hover:scale-110`}>
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground" style={{ fontFamily: 'var(--font-serif)' }}>
                    {item.title}
                  </h3>
                  <div className="space-y-1" style={{ fontFamily: 'var(--font-sans)' }}>
                    {item.details.map((detail) => (
                      <p
                        key={`${item.title}-${detail}`}
                        className="text-sm text-muted-foreground"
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
          <Button asChild size="lg" className="rounded-full px-8 font-semibold shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 hover:-translate-y-0.5">
            <Link to="/contact">
              Schedule an Appointment
              <ArrowRight className="h-4 w-4 ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Contact;
