import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Link } from "react-router-dom";
import {
  Heart,
  Star,
  Phone,
  Calendar,
  CheckCircle,
  Stethoscope,
  Activity,
  ArrowRight,
  Play,
  MessageSquare,
  Shield,
} from "lucide-react";

const Index = () => {
  const featuredDoctors = [
    {
      name: "Dr. Sarah Johnson",
      title: "Chief Cardiologist",
      specialization: "Interventional Cardiology",
      image:
        "https://img.freepik.com/free-photo/beautiful-young-female-doctor-looking-camera-office_1301-7807.jpg?semt=ais_hybrid&w=740&q=80",
      rating: 4.9,
      availability: "Available Today",
    },
    {
      name: "Dr. Michael Chen",
      title: "Senior Cardiologist",
      specialization: "Electrophysiology",
      image: "https://thumbs.dreamstime.com/b/young-doctor-16088825.jpg",
      rating: 4.8,
      availability: "Available Tomorrow",
    },
  ];

  const testimonials = [
    {
      name: "Robert Thompson",
      text: "Dr. Johnson and her team saved my life. The cardiac surgery was flawless and the aftercare extraordinary.",
      rating: 5,
      condition: "Heart Surgery Patient",
    },
    {
      name: "Maria Gonzalez",
      text: "The preventive cardiology program transformed my health completely. I couldn't be more grateful.",
      rating: 5,
      condition: "Preventive Care",
    },
  ];

  const emergencyServices = [
    {
      title: "Heart Attack Emergency",
      description: "Immediate cardiac catheterization available 24/7",
      icon: Heart,
      urgency: "Critical",
      color: "text-rose-600 bg-rose-500/10",
    },
    {
      title: "Chest Pain Evaluation",
      description: "Rapid diagnostic testing and treatment",
      icon: Stethoscope,
      urgency: "Urgent",
      color: "text-amber-600 bg-amber-500/10",
    },
    {
      title: "Arrhythmia Management",
      description: "Advanced electrophysiology emergency care",
      icon: Activity,
      urgency: "Priority",
      color: "text-blue-600 bg-blue-500/10",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <About />
      <Services />

      {/* Featured Doctors */}
      <section className="py-24 sm:py-32 bg-muted/30 relative overflow-hidden">
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-primary/5 rounded-full blur-[100px]" />
        <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="mb-16 text-center sm:mb-20">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-primary mb-6" style={{ fontFamily: 'var(--font-sans)' }}>
              Our Medical Team
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-5">
              Meet Our Expert Cardiologists
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground leading-relaxed" style={{ fontFamily: 'var(--font-sans)' }}>
              Board-certified specialists committed to providing exceptional cardiac care.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 mb-14 max-w-4xl mx-auto">
            {featuredDoctors.map((doctor) => (
              <Card
                key={doctor.name}
                className="group overflow-hidden border-0 bg-card shadow-card hover:shadow-elevated transition-all duration-500 hover:-translate-y-2"
              >
                <div className="flex">
                  <div className="w-2/5 relative overflow-hidden">
                    <img
                      src={doctor.image}
                      alt={doctor.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/10" />
                  </div>
                  <div className="w-3/5 p-6">
                    <div className="flex items-center gap-1.5 mb-3">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={`${doctor.name}-star-${i}`}
                          className={`h-3.5 w-3.5 ${
                            i < Math.floor(doctor.rating)
                              ? "fill-amber-400 text-amber-400"
                              : "text-gray-200"
                          }`}
                        />
                      ))}
                      <span className="text-xs text-muted-foreground ml-1" style={{ fontFamily: 'var(--font-sans)' }}>
                        ({doctor.rating})
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-0.5">
                      {doctor.name}
                    </h3>
                    <p className="text-primary text-sm font-semibold mb-0.5" style={{ fontFamily: 'var(--font-sans)' }}>
                      {doctor.title}
                    </p>
                    <p className="text-xs text-muted-foreground mb-4" style={{ fontFamily: 'var(--font-sans)' }}>
                      {doctor.specialization}
                    </p>
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse-soft" />
                      <span className="text-xs text-emerald-600 font-semibold" style={{ fontFamily: 'var(--font-sans)' }}>
                        {doctor.availability}
                      </span>
                    </div>
                    <Button size="sm" className="w-full rounded-full font-semibold shadow-sm text-xs">
                      <Calendar className="h-3.5 w-3.5 mr-1.5" />
                      Book Appointment
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button asChild size="lg" variant="outline" className="rounded-full px-8 font-semibold">
              <Link to="/doctors">
                View All Doctors
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Emergency Services */}
      <section className="py-24 sm:py-32 bg-background relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-destructive/3 rounded-full blur-[120px]" />

        <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="mb-16 text-center sm:mb-20">
            <span className="inline-flex items-center gap-2 rounded-full border border-destructive/20 bg-destructive/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-destructive mb-6" style={{ fontFamily: 'var(--font-sans)' }}>
              Emergency Care
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-5">
              24/7 Cardiac Emergency Services
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground leading-relaxed" style={{ fontFamily: 'var(--font-sans)' }}>
              When every second counts, our emergency cardiac team is ready to provide life-saving care.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3 mb-14">
            {emergencyServices.map((service) => {
              const Icon = service.icon;
              return (
                <Card
                  key={service.title}
                  className="group border-0 bg-card shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-2 overflow-hidden relative"
                >
                  <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-destructive/0 via-destructive/60 to-destructive/0 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                  <CardContent className="p-7">
                    <div className="flex items-center justify-between mb-5">
                      <div className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl ${service.color} transition-transform duration-300 group-hover:scale-110`}>
                        <Icon className="h-7 w-7" />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-destructive bg-destructive/8 px-3 py-1 rounded-full" style={{ fontFamily: 'var(--font-sans)' }}>
                        {service.urgency}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2" style={{ fontFamily: 'var(--font-serif)' }}>
                      {service.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-5 leading-relaxed" style={{ fontFamily: 'var(--font-sans)' }}>
                      {service.description}
                    </p>
                    <Button variant="destructive" size="sm" className="w-full rounded-full font-semibold">
                      <Phone className="h-3.5 w-3.5 mr-2" />
                      Call Emergency: 911
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Emergency Hotline */}
          <div className="text-center rounded-2xl bg-gradient-to-r from-destructive/5 to-destructive/10 border border-destructive/10 p-10">
            <Phone className="h-10 w-10 mx-auto mb-4 text-destructive" />
            <h3 className="text-2xl font-bold text-foreground mb-3">
              Cardiac Emergency Hotline
            </h3>
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="text-4xl font-bold text-destructive" style={{ fontFamily: 'var(--font-sans)' }}>
                0-800-777-2331
              </span>
            </div>
            <p className="text-muted-foreground text-sm" style={{ fontFamily: 'var(--font-sans)' }}>
              Available 24/7 for cardiac emergencies and urgent consultations
            </p>
          </div>
        </div>
      </section>

      {/* Patient Testimonials */}
      <section className="py-24 sm:py-32 bg-muted/30 relative overflow-hidden">
        <div className="absolute top-1/2 left-0 w-72 h-72 bg-primary/5 rounded-full blur-[100px]" />

        <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="mb-16 text-center sm:mb-20">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-primary mb-6" style={{ fontFamily: 'var(--font-sans)' }}>
              Patient Stories
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-5">
              What Our Patients Say
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground leading-relaxed" style={{ fontFamily: 'var(--font-sans)' }}>
              Real experiences from patients who trust us with their heart health.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 mb-14 max-w-4xl mx-auto">
            {testimonials.map((testimonial) => (
              <Card
                key={testimonial.name}
                className="border-0 bg-card shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-1 overflow-hidden"
              >
                <CardContent className="p-8">
                  <div className="flex items-center gap-0.5 mb-5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={`${testimonial.name}-star-${i}`}
                        className="h-4 w-4 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <blockquote className="text-base text-foreground mb-6 leading-relaxed" style={{ fontFamily: 'var(--font-sans)' }}>
                    "{testimonial.text}"
                  </blockquote>
                  <div className="flex items-center gap-4 pt-5 border-t border-border/50">
                    <Avatar className="h-12 w-12 ring-2 ring-primary/10">
                      <AvatarFallback className="bg-primary/8 text-primary font-bold text-sm" style={{ fontFamily: 'var(--font-sans)' }}>
                        {testimonial.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div style={{ fontFamily: 'var(--font-sans)' }}>
                      <div className="font-semibold text-foreground text-sm">
                        {testimonial.name}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {testimonial.condition}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button asChild size="lg" variant="outline" className="rounded-full px-8 font-semibold">
              <Link to="/reviews">
                <MessageSquare className="h-4 w-4 mr-2" />
                Read More Reviews
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-24 sm:py-32 bg-background relative overflow-hidden">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/3 rounded-full blur-[120px]" />

        <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="grid gap-16 lg:grid-cols-2 items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-primary mb-6" style={{ fontFamily: 'var(--font-sans)' }}>
                Our Technology
              </span>
              <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
                Advanced Cardiac Care Technology
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed" style={{ fontFamily: 'var(--font-sans)' }}>
                Take a virtual tour of our state-of-the-art cardiac
                catheterization lab and see how our cutting-edge technology
                helps save lives every day.
              </p>
              <div className="space-y-4 mb-8" style={{ fontFamily: 'var(--font-sans)' }}>
                {[
                  "Latest cardiac imaging technology",
                  "Minimally invasive procedures",
                  "Robot-assisted cardiac surgery",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10">
                      <CheckCircle className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-foreground font-medium text-sm">{item}</span>
                  </div>
                ))}
              </div>
              <Button size="lg" className="rounded-full px-8 font-semibold shadow-lg shadow-primary/20">
                <Play className="h-5 w-5 mr-2" />
                Watch Virtual Tour
              </Button>
            </div>
            <div className="relative">
              <Card className="overflow-hidden border-0 shadow-elevated rounded-2xl">
                <div className="aspect-video bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center group cursor-pointer">
                  <div className="text-center">
                    <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 group-hover:scale-110 shadow-lg shadow-primary/10">
                      <Play className="h-8 w-8 ml-1" />
                    </div>
                    <p className="text-sm text-muted-foreground font-medium" style={{ fontFamily: 'var(--font-sans)' }}>
                      Virtual Facility Tour
                    </p>
                  </div>
                </div>
              </Card>
              {/* Decorative dots */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/5 rounded-2xl -z-10" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/3 rounded-2xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
