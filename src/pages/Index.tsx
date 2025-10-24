import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Link } from "react-router-dom";
import {
  Heart,
  Users,
  Award,
  Clock,
  Star,
  Phone,
  Calendar,
  CheckCircle,
  Stethoscope,
  Activity,
  ArrowRight,
  Play,
  MessageSquare,
} from "lucide-react";

const Index = () => {
  const highlights = [
    {
      icon: Users,
      title: "Expert Doctors",
      description: "Board-certified cardiologists with decades of experience",
      link: "/doctors",
    },
    {
      icon: Award,
      title: "Quality Care",
      description: "98% patient satisfaction with state-of-the-art facilities",
      link: "/about",
    },
    {
      icon: Clock,
      title: "24/7 Emergency",
      description: "Round-the-clock cardiac emergency services available",
      link: "/contact",
    },
  ];

  const stats = [
    { number: "15,000+", label: "Patients Treated", icon: Users },
    { number: "25+", label: "Years Experience", icon: Award },
    { number: "98%", label: "Success Rate", icon: CheckCircle },
    { number: "24/7", label: "Emergency Care", icon: Clock },
  ];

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
      text: "Dr. Johnson and her team saved my life. The cardiac surgery was flawless.",
      rating: 5,
      condition: "Heart Surgery Patient",
    },
    {
      name: "Maria Gonzalez",
      text: "The preventive cardiology program transformed my health completely.",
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
    },
    {
      title: "Chest Pain Evaluation",
      description: "Rapid diagnostic testing and treatment",
      icon: Stethoscope,
      urgency: "Urgent",
    },
    {
      title: "Arrhythmia Management",
      description: "Advanced electrophysiology emergency care",
      icon: Activity,
      urgency: "Priority",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />

      {/* Stats Section */}
      <section className="py-16 bg-accent/50">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="grid gap-6 md:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <Card
                  key={stat.label}
                  className="text-center bg-card border-border"
                >
                  <CardContent className="p-6">
                    <Icon className="h-8 w-8 mx-auto mb-3 text-primary" />
                    <div className="text-3xl font-bold text-foreground mb-1">
                      {stat.number}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {stat.label}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quick Highlights */}
      <section className="py-20 bg-background">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="mb-16 text-center">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Why Choose Medicare Cardiology?
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Your heart health is our priority. We provide comprehensive
              cardiac care with compassion and cutting-edge medical technology.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3 mb-16">
            {highlights.map((highlight) => {
              const Icon = highlight.icon;
              return (
                <Card
                  key={highlight.title}
                  className="text-center border-border bg-card hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                >
                  <CardHeader className="pb-4">
                    <div className="mx-auto mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Icon className="h-10 w-10" />
                    </div>
                    <CardTitle className="text-2xl mb-2">
                      {highlight.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {highlight.description}
                    </p>
                    <Button
                      asChild
                      variant="outline"
                      size="lg"
                      className="w-full"
                    >
                      <Link to={highlight.link}>
                        Learn More
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Doctors */}
      <section className="py-20 bg-accent">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="mb-16 text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">
              Our Medical Team
            </span>
            <h2 className="text-4xl font-bold text-foreground mt-4 mb-4">
              Meet Our Expert Cardiologists
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Board-certified specialists committed to providing exceptional
              cardiac care.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 mb-12">
            {featuredDoctors.map((doctor) => (
              <Card
                key={doctor.name}
                className="overflow-hidden bg-card border-border hover:shadow-lg transition-all duration-300"
              >
                <div className="flex">
                  <div className="w-1/3">
                    <img
                      src={doctor.image}
                      alt={doctor.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="w-2/3 p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex items-center">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={`${doctor.name}-star-${i}`}
                            className={`h-4 w-4 ${
                              i < Math.floor(doctor.rating)
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-muted-foreground">
                        ({doctor.rating})
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-1">
                      {doctor.name}
                    </h3>
                    <p className="text-primary font-medium mb-1">
                      {doctor.title}
                    </p>
                    <p className="text-sm text-muted-foreground mb-4">
                      {doctor.specialization}
                    </p>
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-green-600 font-medium">
                        {doctor.availability}
                      </span>
                    </div>
                    <Button size="sm" className="w-full">
                      <Calendar className="h-4 w-4 mr-2" />
                      Book Appointment
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button asChild size="lg" variant="secondary">
              <Link to="/doctors">
                View All Doctors
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Services />

      {/* Emergency Services */}
      <section className="py-20 bg-destructive/5 border-t border-destructive/20">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="mb-16 text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-destructive">
              Emergency Care
            </span>
            <h2 className="text-4xl font-bold text-foreground mt-4 mb-4">
              24/7 Cardiac Emergency Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              When every second counts, our emergency cardiac team is ready to
              provide life-saving care.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3 mb-12">
            {emergencyServices.map((service) => {
              const Icon = service.icon;
              return (
                <Card
                  key={service.title}
                  className="bg-card border-destructive/20 hover:shadow-lg transition-all duration-300"
                >
                  <CardHeader>
                    <div className="flex items-center justify-between mb-4">
                      <Icon className="h-8 w-8 text-destructive" />
                      <Badge variant="destructive" className="text-xs">
                        {service.urgency}
                      </Badge>
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      {service.description}
                    </p>
                    <Button variant="destructive" size="sm" className="w-full">
                      <Phone className="h-4 w-4 mr-2" />
                      Call Emergency: 911
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="text-center bg-card rounded-lg p-8 border border-destructive/20">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Cardiac Emergency Hotline
            </h3>
            <div className="flex items-center justify-center gap-4 mb-6">
              <Phone className="h-6 w-6 text-destructive" />
              <span className="text-3xl font-bold text-destructive">
                0-800-777-2331
              </span>
            </div>
            <p className="text-muted-foreground">
              Available 24/7 for cardiac emergencies and urgent consultations
            </p>
          </div>
        </div>
      </section>

      {/* Patient Testimonials */}
      <section className="py-20 bg-background">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="mb-16 text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">
              Patient Stories
            </span>
            <h2 className="text-4xl font-bold text-foreground mt-4 mb-4">
              What Our Patients Say
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Real experiences from patients who trust us with their heart
              health.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 mb-12">
            {testimonials.map((testimonial) => (
              <Card
                key={testimonial.name}
                className="bg-card border-border p-8"
              >
                <CardContent className="p-0">
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={`${testimonial.name}-star-${i}`}
                        className="h-5 w-5 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                  <blockquote className="text-lg text-foreground mb-6 leading-relaxed">
                    "{testimonial.text}"
                  </blockquote>
                  <div className="flex items-center gap-4">
                    <Avatar className="h-12 w-12">
                      <AvatarFallback className="bg-primary/10 text-primary">
                        {testimonial.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold text-foreground">
                        {testimonial.name}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {testimonial.condition}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button asChild size="lg" variant="outline">
              <Link to="/reviews">
                <MessageSquare className="h-4 w-4 mr-2" />
                Read More Reviews
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-20 bg-accent">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-6">
                Advanced Cardiac Care Technology
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Take a virtual tour of our state-of-the-art cardiac
                catheterization lab and see how our cutting-edge technology
                helps save lives every day.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span className="text-foreground">
                    Latest cardiac imaging technology
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span className="text-foreground">
                    Minimally invasive procedures
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span className="text-foreground">
                    Robot-assisted cardiac surgery
                  </span>
                </div>
              </div>
              <Button size="lg">
                <Play className="h-5 w-5 mr-2" />
                Watch Virtual Tour
              </Button>
            </div>
            <div className="relative">
              <Card className="overflow-hidden">
                <div className="aspect-video bg-muted flex items-center justify-center">
                  <div className="text-center">
                    <Play className="h-16 w-16 mx-auto mb-4 text-primary" />
                    <p className="text-muted-foreground">
                      Virtual Facility Tour
                    </p>
                  </div>
                </div>
              </Card>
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
