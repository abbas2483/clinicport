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
    {
      year: "1999",
      title: "Foundation",
      description:
        "Medicare Cardiology Center established with a vision to provide world-class cardiac care.",
    },
    {
      year: "2005",
      title: "Expansion",
      description:
        "Added advanced cardiac catheterization lab and expanded to 50+ staff members.",
    },
    {
      year: "2012",
      title: "Innovation",
      description:
        "Introduced robot-assisted cardiac surgery and minimally invasive procedures.",
    },
    {
      year: "2018",
      title: "Recognition",
      description:
        "Awarded 'Best Cardiac Center' by National Health Excellence Awards.",
    },
    {
      year: "2024",
      title: "Today",
      description:
        "Leading cardiac center with 15,000+ patients treated and 98% success rate.",
    },
  ];

  const leadership = [
    {
      name: "Dr. Robert Anderson",
      title: "Medical Director & Founder",
      specialization: "Cardiac Surgery",
      experience: "30+ years",
      education: "Harvard Medical School",
      achievements: "Pioneer in minimally invasive cardiac procedures",
    },
    {
      name: "Dr. Jennifer Martinez",
      title: "Chief of Cardiology",
      specialization: "Interventional Cardiology",
      experience: "20+ years",
      education: "Johns Hopkins University",
      achievements: "Published 100+ research papers in cardiac medicine",
    },
    {
      name: "Sarah Thompson",
      title: "Chief Operating Officer",
      specialization: "Healthcare Administration",
      experience: "15+ years",
      education: "Stanford Business School",
      achievements: "Transformed patient care delivery systems",
    },
  ];

  const facilities = [
    {
      icon: Heart,
      title: "Cardiac Catheterization Lab",
      description:
        "State-of-the-art lab with advanced imaging and intervention capabilities",
    },
    {
      icon: Activity,
      title: "Electrophysiology Suite",
      description:
        "Specialized facility for heart rhythm disorder diagnosis and treatment",
    },
    {
      icon: Microscope,
      title: "Research Laboratory",
      description:
        "Cutting-edge research facility for cardiac medicine advancement",
    },
    {
      icon: Building,
      title: "Rehabilitation Center",
      description: "Comprehensive cardiac rehabilitation and wellness programs",
    },
  ];

  const certifications = [
    { name: "Joint Commission Accreditation", level: "Gold Standard" },
    { name: "American Heart Association Recognition", level: "Premier Center" },
    { name: "ISO 9001:2015 Quality Management", level: "Certified" },
    { name: "HIPAA Compliance", level: "Fully Compliant" },
    { name: "Medicare Provider", level: "Approved" },
  ];

  const communityPrograms = [
    {
      title: "Free Heart Screenings",
      description:
        "Monthly community health screenings for early detection of heart disease",
      impact: "5,000+ screenings annually",
    },
    {
      title: "Heart Health Education",
      description:
        "Educational workshops on heart disease prevention and healthy living",
      impact: "50+ workshops per year",
    },
    {
      title: "CPR Training Programs",
      description:
        "Free CPR and AED training for community members and organizations",
      impact: "1,000+ people trained",
    },
    {
      title: "Research Participation",
      description:
        "Opportunities for patients to participate in cutting-edge cardiac research",
      impact: "200+ research participants",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-b from-accent to-background">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="text-center py-16">
            <h1 className="text-5xl font-bold text-foreground mb-6">
              About Medicare Cardiology Center
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              For over 25 years, we've been at the forefront of cardiovascular
              medicine, combining cutting-edge technology with compassionate
              care to save lives and improve health outcomes.
            </p>
          </div>
        </div>
      </section>

      <About />

      {/* Leadership Team */}
      <section className="py-20 bg-accent">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="mb-16 text-center">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Our Leadership Team
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Meet the visionary leaders who guide our mission of providing
              exceptional cardiac care.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {leadership.map((leader) => (
              <Card key={leader.name} className="bg-card border-border">
                <CardHeader className="text-center">
                  <div className="w-24 h-24 bg-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Users className="h-12 w-12 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{leader.name}</CardTitle>
                  <p className="text-primary font-medium">{leader.title}</p>
                </CardHeader>
                <CardContent className="text-center space-y-3">
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Specialization
                    </p>
                    <p className="font-medium">{leader.specialization}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Experience</p>
                    <p className="font-medium">{leader.experience}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Education</p>
                    <p className="font-medium">{leader.education}</p>
                  </div>
                  <div className="pt-2">
                    <Badge variant="secondary" className="text-xs">
                      {leader.achievements}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-background">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="mb-16 text-center">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Our Journey
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From humble beginnings to becoming a leading cardiac center - see
              how we've grown over the years.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-primary/20"></div>
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div
                  key={milestone.year}
                  className={`flex items-center gap-8 ${
                    index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                  }`}
                >
                  <div
                    className={`w-1/2 ${
                      index % 2 === 0 ? "text-right" : "text-left"
                    }`}
                  >
                    <Card className="bg-card border-border">
                      <CardContent className="p-6">
                        <div className="text-2xl font-bold text-primary mb-2">
                          {milestone.year}
                        </div>
                        <h3 className="text-xl font-bold text-foreground mb-2">
                          {milestone.title}
                        </h3>
                        <p className="text-muted-foreground">
                          {milestone.description}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                  <div className="w-4 h-4 bg-primary rounded-full border-4 border-background relative z-10"></div>
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="py-20 bg-accent">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="mb-16 text-center">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              State-of-the-Art Facilities
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our advanced medical facilities are equipped with the latest
              technology to provide the best possible care.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {facilities.map((facility) => {
              const Icon = facility.icon;
              return (
                <Card
                  key={facility.title}
                  className="bg-card border-border hover:shadow-lg transition-all duration-300"
                >
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Icon className="h-8 w-8 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-xl">
                          {facility.title}
                        </CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      {facility.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-background">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="mb-16 text-center">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Certifications & Accreditations
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our commitment to quality is recognized by leading healthcare
              organizations.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert) => (
              <Card key={cert.name} className="bg-card border-border">
                <CardContent className="p-6 text-center">
                  <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold text-foreground mb-2">
                    {cert.name}
                  </h3>
                  <Badge variant="secondary">{cert.level}</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Community Programs */}
      <section className="py-20 bg-accent">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="mb-16 text-center">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Community Outreach
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We're committed to improving heart health in our community through
              education and prevention programs.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {communityPrograms.map((program) => (
              <Card key={program.title} className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Heart className="h-5 w-5 text-primary" />
                    {program.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    {program.description}
                  </p>
                  <div className="flex items-center gap-2">
                    <Target className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium text-primary">
                      {program.impact}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button asChild size="lg">
              <Link to="/contact">
                <ArrowRight className="h-4 w-4 mr-2" />
                Get Involved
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
