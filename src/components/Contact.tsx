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
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-primary tracking-widest uppercase">
            Get In Touch
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mt-4 mb-4">
            Contact Our Team
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Contact us to get a dedicated doctor for your issues. We're here to help you maintain a healthy heart.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {contactInfo.map((item, index) => {
            const Icon = item.icon;
            return (
              <Card
                key={index}
                className="text-center hover:shadow-lg transition-all duration-300 border-border"
              >
                <CardContent className="pt-8 pb-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{item.title}</h3>
                  {item.details.map((detail, idx) => (
                    <p key={idx} className="text-muted-foreground">
                      {detail}
                    </p>
                  ))}
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="text-center">
          <Button size="lg" className="shadow-xl">
            Schedule an Appointment
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Contact;
