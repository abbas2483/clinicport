import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, MapPin, Calendar, Phone } from "lucide-react";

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
    <section id="doctors" className="scroll-mt-24 bg-accent py-20 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="mb-12 text-center sm:mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.4em] text-primary sm:text-sm">
            Our Medical Team
          </span>
          <h2 className="mt-4 mb-4 text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
            Expert Cardiologists You Can Trust
          </h2>
          <p className="mx-auto max-w-2xl text-base text-muted-foreground sm:text-lg">
            Our board-certified cardiologists bring decades of experience and
            are committed to providing personalized, compassionate care for
            every patient.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {doctors.map((doctor) => (
            <Card
              key={doctor.id}
              className="group overflow-hidden border-none bg-card transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="aspect-[3/4] overflow-hidden bg-muted">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <CardContent className="p-6">
                <div className="mb-3 flex items-start justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-foreground">
                      {doctor.name}
                    </h3>
                    <p className="text-sm font-medium text-primary">
                      {doctor.title}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {doctor.specialization}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 rounded-full bg-primary/10 px-2 py-1">
                    <Star className="h-3 w-3 fill-primary text-primary" />
                    <span className="text-xs font-medium">{doctor.rating}</span>
                  </div>
                </div>

                <div className="mb-4 flex flex-wrap gap-1">
                  {doctor.credentials.map((credential) => (
                    <Badge
                      key={credential}
                      variant="outline"
                      className="text-xs"
                    >
                      {credential}
                    </Badge>
                  ))}
                </div>

                <div className="mb-4 space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>{doctor.experience} experience</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    <span>{doctor.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    <span>Available {doctor.availability}</span>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="mb-2 text-sm font-medium text-foreground">
                    Expertise:
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {doctor.expertise.map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="text-xs"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button size="sm" className="flex-1 normal-case">
                    Book Appointment
                  </Button>
                  <Button size="sm" variant="outline" className="normal-case">
                    View Profile
                  </Button>
                </div>

                <div className="mt-3 text-center">
                  <p className="text-xs text-muted-foreground">
                    {doctor.reviews} patient reviews
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button size="lg" variant="secondary">
            View All Doctors
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Doctors;
