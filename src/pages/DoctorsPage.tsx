import Navigation from "@/components/Navigation";
import Doctors from "@/components/Doctors";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Heart, Search, Filter, Calendar, Phone, Award, Users, Clock, Star, CheckCircle } from "lucide-react";

const DoctorsPage = () => {
  const specializations = ["All", "Interventional Cardiology", "Electrophysiology", "Preventive Cardiology", "Cardiac Surgery", "Heart Failure"];

  const departmentStats = [
    { label: "Board-Certified Doctors", value: "15+", icon: Award },
    { label: "Combined Experience", value: "200+ Years", icon: Clock },
    { label: "Patients Treated", value: "15,000+", icon: Users },
    { label: "Average Rating", value: "4.9/5", icon: Star },
  ];

  const whyChooseUs = [
    { title: "Board Certification", description: "All our cardiologists are board-certified with additional subspecialty training", icon: Award },
    { title: "Multidisciplinary Approach", description: "Our team works together to provide comprehensive, coordinated care", icon: Users },
    { title: "Latest Technology", description: "We use cutting-edge diagnostic and treatment technologies", icon: Heart },
    { title: "Personalized Care", description: "Each patient receives a customized treatment plan based on their unique needs", icon: CheckCircle },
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
              Medical Team
            </span>
            <h1 className="text-5xl sm:text-6xl font-bold text-foreground mb-6">
              Our Expert Medical Team
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-10" style={{ fontFamily: 'var(--font-sans)' }}>
              Meet our world-class team of board-certified cardiologists.
            </p>

            {/* Search */}
            <div className="max-w-2xl mx-auto">
              <div className="flex gap-3 mb-5">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search doctors by name or specialization..." className="pl-11 rounded-full h-11" />
                </div>
                <Button variant="outline" size="icon" className="rounded-full h-11 w-11">
                  <Filter className="h-4 w-4" />
                </Button>
              </div>

              <div className="flex flex-wrap gap-2 justify-center">
                {specializations.map((spec) => (
                  <Badge key={spec} variant="secondary" className="cursor-pointer rounded-full px-3 py-1 hover:bg-primary hover:text-primary-foreground transition-colors duration-200">
                    {spec}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-background border-b border-border/50">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="grid gap-6 md:grid-cols-4">
            {departmentStats.map((stat) => {
              const Icon = stat.icon;
              return (
                <Card key={stat.label} className="border-0 bg-card shadow-card text-center">
                  <CardContent className="p-6">
                    <Icon className="h-10 w-10 mx-auto mb-4 text-primary" />
                    <div className="text-3xl font-bold text-foreground mb-1" style={{ fontFamily: 'var(--font-sans)' }}>{stat.value}</div>
                    <div className="text-sm text-muted-foreground" style={{ fontFamily: 'var(--font-sans)' }}>{stat.label}</div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <Doctors />

      {/* Why Choose */}
      <section className="py-24 sm:py-32 bg-background">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="mb-16 text-center">
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-5">Why Choose Our Doctors?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto" style={{ fontFamily: 'var(--font-sans)' }}>
              Our cardiologists are passionate about providing personalized, compassionate care.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {whyChooseUs.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title} className="group border-0 bg-card shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-1 overflow-hidden relative">
                  <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary/0 via-primary to-primary/0 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                  <CardContent className="p-7 flex items-start gap-5">
                    <div className="flex-shrink-0 w-14 h-14 bg-primary/8 rounded-2xl flex items-center justify-center group-hover:bg-primary/15 transition-colors duration-300">
                      <Icon className="h-7 w-7 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground mb-1">{item.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: 'var(--font-sans)' }}>{item.description}</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Emergency CTA */}
      <section className="py-16 bg-muted/30">
        <div className="mx-auto w-full max-w-4xl px-5 sm:px-8">
          <Card className="border-0 bg-gradient-to-r from-primary/8 to-primary/3 shadow-card">
            <CardContent className="p-10 text-center">
              <Phone className="h-12 w-12 mx-auto mb-4 text-primary" />
              <h3 className="text-2xl font-bold text-foreground mb-2">
                Need to Speak with a Doctor Urgently?
              </h3>
              <p className="text-muted-foreground mb-6 max-w-lg mx-auto" style={{ fontFamily: 'var(--font-sans)' }}>
                Our on-call cardiologists are available 24/7 for emergency consultations.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button size="lg" className="rounded-full px-8 font-semibold shadow-lg shadow-primary/20">
                  <Phone className="h-4 w-4 mr-2" />
                  Call Emergency Line
                </Button>
                <Button size="lg" variant="outline" className="rounded-full px-8 font-semibold">
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule Appointment
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default DoctorsPage;
