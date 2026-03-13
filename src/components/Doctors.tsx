import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, MapPin, Calendar, Phone, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Doctors = () => {
  const doctors = [
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      title: "Chief Cardiologist",
      specialization: "Interventional Cardiology",
      experience: "15 years",
      rating: 4.9,
      reviews: 127,
      location: "New York",
      availability: "Mon - Fri",
      image:
        "https://img.freepik.com/free-photo/beautiful-young-female-doctor-looking-camera-office_1301-7807.jpg?semt=ais_hybrid&w=740&q=80",
      credentials: ["MD", "FACC", "FSCAI"],
      expertise: ["Heart Surgery", "Angioplasty", "Cardiac Catheterization"],
    },
    {
      id: 2,
      name: "Dr. Michael Chen",
      title: "Senior Cardiologist",
      specialization: "Electrophysiology",
      experience: "12 years",
      rating: 4.8,
      reviews: 89,
      location: "New York",
      availability: "Mon - Thu",
      image: "https://thumbs.dreamstime.com/b/young-doctor-16088825.jpg",
      credentials: ["MD", "PhD", "FACC"],
      expertise: ["Arrhythmia", "Pacemaker", "Heart Rhythm Disorders"],
    },
    {
      id: 3,
      name: "Dr. Emily Rodriguez",
      title: "Preventive Cardiologist",
      specialization: "Preventive Cardiology",
      experience: "10 years",
      rating: 4.9,
      reviews: 156,
      location: "New York",
      availability: "Tue - Sat",
      image:
        "https://coldeeze.com/cdn/shop/files/doctor-samples-mobile.png?v=1710203867&width=1200",
      credentials: ["MD", "MPH", "FACC"],
      expertise: [
        "Heart Disease Prevention",
        "Lifestyle Medicine",
        "Risk Assessment",
      ],
    },
  ];

  return (
    <section id="doctors" className="scroll-mt-24 py-24 sm:py-32 bg-muted/30 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-primary/5 rounded-full blur-[100px]" />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="mb-16 text-center sm:mb-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-primary mb-6" style={{ fontFamily: 'var(--font-sans)' }}>
            Our Medical Team
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-5">
            Expert Cardiologists You Can Trust
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground leading-relaxed" style={{ fontFamily: 'var(--font-sans)' }}>
            Our board-certified specialists bring decades of experience and are
            committed to providing personalized, compassionate care.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {doctors.map((doctor) => (
            <Card
              key={doctor.id}
              className="group overflow-hidden border-0 bg-card shadow-card hover:shadow-elevated transition-all duration-500 hover:-translate-y-2"
            >
              {/* Image */}
              <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                {/* Rating badge */}
                <div className="absolute top-4 right-4 flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur-sm px-3 py-1.5 shadow-sm">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  <span className="text-xs font-bold text-foreground">{doctor.rating}</span>
                </div>

                {/* Name overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="text-xl font-bold text-white mb-0.5">
                    {doctor.name}
                  </h3>
                  <p className="text-sm font-medium text-white/80" style={{ fontFamily: 'var(--font-sans)' }}>
                    {doctor.title}
                  </p>
                </div>
              </div>

              <CardContent className="p-5 space-y-4">
                {/* Specialization */}
                <p className="text-sm text-primary font-semibold" style={{ fontFamily: 'var(--font-sans)' }}>
                  {doctor.specialization}
                </p>

                {/* Credentials */}
                <div className="flex flex-wrap gap-1.5">
                  {doctor.credentials.map((credential) => (
                    <Badge
                      key={credential}
                      variant="outline"
                      className="text-xs font-medium rounded-full px-2.5 py-0.5 border-border/60"
                    >
                      {credential}
                    </Badge>
                  ))}
                </div>

                {/* Info */}
                <div className="space-y-2 text-sm text-muted-foreground" style={{ fontFamily: 'var(--font-sans)' }}>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{doctor.experience} experience</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{doctor.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5" />
                    <span>Available {doctor.availability}</span>
                  </div>
                </div>

                {/* Expertise tags */}
                <div className="flex flex-wrap gap-1.5">
                  {doctor.expertise.map((skill) => (
                    <Badge
                      key={skill}
                      variant="secondary"
                      className="text-xs rounded-full"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-1">
                  <Button size="sm" className="flex-1 rounded-full font-semibold shadow-sm">
                    Book Appointment
                  </Button>
                  <Button size="sm" variant="outline" className="rounded-full font-medium">
                    Profile
                  </Button>
                </div>

                <p className="text-center text-xs text-muted-foreground" style={{ fontFamily: 'var(--font-sans)' }}>
                  {doctor.reviews} patient reviews
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Button asChild size="lg" variant="outline" className="rounded-full px-8 font-semibold">
            <Link to="/doctors">
              View All Doctors
              <ArrowRight className="h-4 w-4 ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Doctors;
