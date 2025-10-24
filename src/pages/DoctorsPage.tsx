import Navigation from "@/components/Navigation";
import Doctors from "@/components/Doctors";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Heart,
  Search,
  Filter,
  Calendar,
  Phone,
  Award,
  Users,
  Clock,
  Star,
  CheckCircle,
} from "lucide-react";

const DoctorsPage = () => {
  const specializations = [
    "All Specializations",
    "Interventional Cardiology",
    "Electrophysiology",
    "Preventive Cardiology",
    "Cardiac Surgery",
    "Heart Failure",
    "Pediatric Cardiology",
  ];

  const departmentStats = [
    { label: "Board-Certified Doctors", value: "15+", icon: Award },
    { label: "Combined Experience", value: "200+ Years", icon: Clock },
    { label: "Patients Treated", value: "15,000+", icon: Users },
    { label: "Average Rating", value: "4.9/5", icon: Star },
  ];

  const whyChooseUs = [
    {
      title: "Board Certification",
      description:
        "All our cardiologists are board-certified with additional subspecialty training",
      icon: Award,
    },
    {
      title: "Multidisciplinary Approach",
      description:
        "Our team works together to provide comprehensive, coordinated care",
      icon: Users,
    },
    {
      title: "Latest Technology",
      description: "We use cutting-edge diagnostic and treatment technologies",
      icon: Heart,
    },
    {
      title: "Personalized Care",
      description:
        "Each patient receives a customized treatment plan based on their unique needs",
      icon: CheckCircle,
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
              Our Expert Medical Team
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-8">
              Meet our world-class team of board-certified cardiologists, each
              bringing decades of experience and specialized expertise to
              provide you with the best possible care.
            </p>

            {/* Search and Filter */}
            <div className="max-w-2xl mx-auto">
              <div className="flex gap-4 mb-6">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search doctors by name or specialization..."
                    className="pl-10"
                  />
                </div>
                <Button variant="outline" size="icon">
                  <Filter className="h-4 w-4" />
                </Button>
              </div>

              <div className="flex flex-wrap gap-2 justify-center">
                {specializations.map((spec) => (
                  <Badge
                    key={spec}
                    variant="secondary"
                    className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
                  >
                    {spec}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Department Stats */}
      <section className="py-16 bg-background border-b">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="grid gap-6 md:grid-cols-4">
            {departmentStats.map((stat) => {
              const Icon = stat.icon;
              return (
                <Card
                  key={stat.label}
                  className="text-center bg-card border-border"
                >
                  <CardContent className="p-6">
                    <Icon className="h-10 w-10 mx-auto mb-4 text-primary" />
                    <div className="text-3xl font-bold text-foreground mb-2">
                      {stat.value}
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

      <Doctors />

      {/* Why Choose Our Doctors */}
      <section className="py-20 bg-accent">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="mb-16 text-center">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Why Choose Our Doctors?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our cardiologists are not just highly qualified - they're
              passionate about providing personalized, compassionate care that
              puts patients first.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {whyChooseUs.map((item) => {
              const Icon = item.icon;
              return (
                <Card
                  key={item.title}
                  className="bg-card border-border hover:shadow-lg transition-all duration-300"
                >
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Icon className="h-8 w-8 text-primary" />
                      </div>
                      <CardTitle className="text-xl">{item.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="py-16 bg-background">
        <div className="mx-auto w-full max-w-4xl px-4 sm:px-6">
          <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
            <CardContent className="p-8 text-center">
              <Phone className="h-12 w-12 mx-auto mb-4 text-primary" />
              <h3 className="text-2xl font-bold text-foreground mb-2">
                Need to Speak with a Doctor Urgently?
              </h3>
              <p className="text-muted-foreground mb-6">
                Our on-call cardiologists are available 24/7 for emergency
                consultations and urgent medical concerns.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg">
                  <Phone className="h-4 w-4 mr-2" />
                  Call Emergency Line
                </Button>
                <Button size="lg" variant="outline">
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
