import Navigation from "@/components/Navigation";
import About from "@/components/About";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import {
  Heart,
  Users,
  Building,
  ArrowRight,
  Shield,
  Microscope,
  Activity,
  Target,
} from "lucide-react";

const AboutPage = () => {
  const milestones = [
    { year: "1999", title: "Foundation", description: "Medicare Cardiology Center established with a vision to provide world-class cardiac care." },
    { year: "2005", title: "Expansion", description: "Added advanced cardiac catheterization lab and expanded to 50+ staff members." },
    { year: "2012", title: "Innovation", description: "Introduced robot-assisted cardiac surgery and minimally invasive procedures." },
    { year: "2018", title: "Recognition", description: "Awarded 'Best Cardiac Center' by National Health Excellence Awards." },
    { year: "2024", title: "Today", description: "Leading cardiac center with 15,000+ patients treated and 98% success rate." },
  ];

  const leadership = [
    { name: "Dr. Robert Anderson", title: "Medical Director & Founder", specialization: "Cardiac Surgery", experience: "30+ years", education: "Harvard Medical School", achievements: "Pioneer in minimally invasive cardiac procedures" },
    { name: "Dr. Jennifer Martinez", title: "Chief of Cardiology", specialization: "Interventional Cardiology", experience: "20+ years", education: "Johns Hopkins University", achievements: "Published 100+ research papers" },
    { name: "Sarah Thompson", title: "Chief Operating Officer", specialization: "Healthcare Administration", experience: "15+ years", education: "Stanford Business School", achievements: "Transformed patient care delivery" },
  ];

  const facilities = [
    { icon: Heart, title: "Cardiac Catheterization Lab", description: "State-of-the-art lab with advanced imaging and intervention capabilities" },
    { icon: Activity, title: "Electrophysiology Suite", description: "Specialized facility for heart rhythm disorder diagnosis and treatment" },
    { icon: Microscope, title: "Research Laboratory", description: "Cutting-edge research facility for cardiac medicine advancement" },
    { icon: Building, title: "Rehabilitation Center", description: "Comprehensive cardiac rehabilitation and wellness programs" },
  ];

  const certifications = [
    { name: "Joint Commission Accreditation", level: "Gold Standard" },
    { name: "American Heart Association", level: "Premier Center" },
    { name: "ISO 9001:2015 Quality", level: "Certified" },
    { name: "HIPAA Compliance", level: "Fully Compliant" },
    { name: "Medicare Provider", level: "Approved" },
  ];

  const communityPrograms = [
    { title: "Free Heart Screenings", description: "Monthly community health screenings for early detection of heart disease", impact: "5,000+ screenings annually" },
    { title: "Heart Health Education", description: "Educational workshops on heart disease prevention and healthy living", impact: "50+ workshops per year" },
    { title: "CPR Training Programs", description: "Free CPR and AED training for community members and organizations", impact: "1,000+ people trained" },
    { title: "Research Participation", description: "Opportunities for patients to participate in cutting-edge cardiac research", impact: "200+ research participants" },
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
              About Us
            </span>
            <h1 className="text-5xl sm:text-6xl font-bold text-foreground mb-6">
              About Medicare Cardiology
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed" style={{ fontFamily: 'var(--font-sans)' }}>
              For over 25 years, we've been at the forefront of cardiovascular
              medicine, combining cutting-edge technology with compassionate care.
            </p>
          </div>
        </div>
      </section>

      <About />

      {/* Leadership Team */}
      <section className="py-24 sm:py-32 bg-background relative overflow-hidden">
        <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="mb-16 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-primary mb-6" style={{ fontFamily: 'var(--font-sans)' }}>
              Leadership
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-5">Our Leadership Team</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed" style={{ fontFamily: 'var(--font-sans)' }}>
              Meet the visionary leaders who guide our mission.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {leadership.map((leader) => (
              <Card key={leader.name} className="border-0 bg-card shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-1 group overflow-hidden relative">
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary/0 via-primary to-primary/0 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                <CardHeader className="text-center pb-4">
                  <div className="w-24 h-24 bg-primary/8 rounded-full mx-auto mb-4 flex items-center justify-center group-hover:bg-primary/15 transition-colors duration-300">
                    <Users className="h-12 w-12 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{leader.name}</CardTitle>
                  <p className="text-primary font-semibold text-sm" style={{ fontFamily: 'var(--font-sans)' }}>{leader.title}</p>
                </CardHeader>
                <CardContent className="text-center space-y-3" style={{ fontFamily: 'var(--font-sans)' }}>
                  <div><p className="text-xs text-muted-foreground">Specialization</p><p className="font-medium text-sm">{leader.specialization}</p></div>
                  <div><p className="text-xs text-muted-foreground">Experience</p><p className="font-medium text-sm">{leader.experience}</p></div>
                  <div><p className="text-xs text-muted-foreground">Education</p><p className="font-medium text-sm">{leader.education}</p></div>
                  <div className="pt-2">
                    <Badge variant="secondary" className="text-xs rounded-full">{leader.achievements}</Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 sm:py-32 bg-muted/30 relative overflow-hidden">
        <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="mb-16 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-primary mb-6" style={{ fontFamily: 'var(--font-sans)' }}>
              Our Journey
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-5">Our Journey</h2>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-[2px] bg-gradient-to-b from-primary/30 via-primary/20 to-primary/5 hidden md:block" />
            <div className="space-y-8">
              {milestones.map((ms, index) => (
                <div key={ms.year} className={`flex flex-col md:flex-row items-center gap-6 md:gap-8 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                  <div className={`w-full md:w-1/2 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                    <Card className="border-0 bg-card shadow-card hover:shadow-card-hover transition-all duration-500">
                      <CardContent className="p-6">
                        <div className="text-2xl font-bold gradient-text mb-1" style={{ fontFamily: 'var(--font-sans)' }}>{ms.year}</div>
                        <h3 className="text-xl font-bold text-foreground mb-2">{ms.title}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: 'var(--font-sans)' }}>{ms.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                  <div className="hidden md:flex w-4 h-4 bg-primary rounded-full border-4 border-background relative z-10 shadow-md" />
                  <div className="hidden md:block w-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="py-24 sm:py-32 bg-background relative overflow-hidden">
        <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="mb-16 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-primary mb-6" style={{ fontFamily: 'var(--font-sans)' }}>
              Facilities
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-5">State-of-the-Art Facilities</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {facilities.map((f) => {
              const Icon = f.icon;
              return (
                <Card key={f.title} className="group border-0 bg-card shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-1 overflow-hidden relative">
                  <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary/0 via-primary to-primary/0 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                  <CardContent className="p-7 flex items-start gap-5">
                    <div className="flex-shrink-0 w-14 h-14 bg-primary/8 rounded-2xl flex items-center justify-center group-hover:bg-primary/15 transition-colors duration-300">
                      <Icon className="h-7 w-7 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground mb-1">{f.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: 'var(--font-sans)' }}>{f.description}</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-24 sm:py-32 bg-muted/30">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="mb-16 text-center">
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-5">Certifications & Accreditations</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-5">
            {certifications.map((cert) => (
              <Card key={cert.name} className="border-0 bg-card shadow-card text-center hover:shadow-card-hover transition-all duration-500 hover:-translate-y-1">
                <CardContent className="p-6">
                  <Shield className="h-10 w-10 text-primary mx-auto mb-3" />
                  <h3 className="font-bold text-foreground mb-2 text-sm" style={{ fontFamily: 'var(--font-sans)' }}>{cert.name}</h3>
                  <Badge variant="secondary" className="text-xs rounded-full">{cert.level}</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Community Programs */}
      <section className="py-24 sm:py-32 bg-background">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="mb-16 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-primary mb-6" style={{ fontFamily: 'var(--font-sans)' }}>
              Community
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-5">Community Outreach</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {communityPrograms.map((p) => (
              <Card key={p.title} className="border-0 bg-card shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-1">
                <CardContent className="p-7">
                  <div className="flex items-center gap-3 mb-3">
                    <Heart className="h-5 w-5 text-primary" />
                    <h3 className="text-lg font-bold text-foreground">{p.title}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed" style={{ fontFamily: 'var(--font-sans)' }}>{p.description}</p>
                  <div className="flex items-center gap-2">
                    <Target className="h-4 w-4 text-primary" />
                    <span className="text-sm font-semibold text-primary" style={{ fontFamily: 'var(--font-sans)' }}>{p.impact}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Button asChild size="lg" className="rounded-full px-8 font-semibold shadow-lg shadow-primary/20">
              <Link to="/contact">
                Get Involved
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

export default AboutPage;
