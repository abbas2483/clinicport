import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, Quote } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Robert Thompson",
      age: 58,
      condition: "Heart Surgery Patient",
      rating: 5,
      text: "Dr. Johnson and her team saved my life. The cardiac surgery was flawless, and the aftercare was exceptional. I'm back to playing golf with my grandchildren thanks to Medicare Cardiology Center.",
      image: "/api/placeholder/80/80",
      date: "3 weeks ago",
    },
    {
      id: 2,
      name: "Maria Gonzalez",
      age: 45,
      condition: "Preventive Care Patient",
      rating: 5,
      text: "The preventive cardiology program helped me understand my heart health risks. Dr. Rodriguez created a personalized plan that has completely transformed my lifestyle and health markers.",
      image: "/api/placeholder/80/80",
      date: "1 month ago",
    },
    {
      id: 3,
      name: "David Kim",
      age: 62,
      condition: "Arrhythmia Patient",
      rating: 5,
      text: "I was experiencing irregular heartbeats for months. Dr. Chen diagnosed the issue quickly and the pacemaker procedure went smoothly. I feel like I have my life back.",
      image: "/api/placeholder/80/80",
      date: "2 months ago",
    },
    {
      id: 4,
      name: "Sarah Williams",
      age: 52,
      condition: "Cardiac Rehabilitation",
      rating: 5,
      text: "The cardiac rehabilitation program was incredibly comprehensive. The staff was supportive throughout my recovery journey, and I've never felt stronger or more confident about my heart health.",
      image: "/api/placeholder/80/80",
      date: "6 weeks ago",
    },
    {
      id: 5,
      name: "James Mitchell",
      age: 67,
      condition: "Emergency Care Patient",
      rating: 5,
      text: "When I had my heart attack, the emergency team at Medicare Cardiology acted swiftly and professionally. Their quick response and expertise literally saved my life. Forever grateful.",
      image: "/api/placeholder/80/80",
      date: "2 weeks ago",
    },
    {
      id: 6,
      name: "Lisa Anderson",
      age: 41,
      condition: "Family History Screening",
      rating: 5,
      text: "With a family history of heart disease, I was worried about my risk. The comprehensive screening and genetic counseling gave me peace of mind and a clear prevention strategy.",
      image: "/api/placeholder/80/80",
      date: "1 week ago",
    },
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`h-4 w-4 ${
          index < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
        }`}
      />
    ));
  };

  return (
    <section
      id="testimonials"
      className="scroll-mt-24 bg-background py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="mb-12 text-center sm:mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.4em] text-primary sm:text-sm">
            Patient Stories
          </span>
          <h2 className="mt-4 mb-4 text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
            Real Stories from Real Patients
          </h2>
          <p className="mx-auto max-w-2xl text-base text-muted-foreground sm:text-lg">
            Hear directly from our patients about their experiences and how our
            care has impacted their lives.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card
              key={testimonial.id}
              className="group border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <CardContent className="p-6">
                <div className="mb-4 flex items-start justify-between">
                  <div className="flex items-center gap-1">
                    {renderStars(testimonial.rating)}
                  </div>
                  <Quote className="h-6 w-6 text-primary/30" />
                </div>

                <blockquote className="mb-4 text-sm leading-relaxed text-muted-foreground">
                  "{testimonial.text}"
                </blockquote>

                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarImage
                      src={testimonial.image}
                      alt={testimonial.name}
                    />
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {testimonial.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold text-foreground">
                        {testimonial.name}
                      </h4>
                      <span className="text-xs text-muted-foreground">
                        Age {testimonial.age}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {testimonial.condition}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {testimonial.date}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="mb-4 flex items-center justify-center gap-2">
            <div className="flex items-center gap-1">{renderStars(5)}</div>
            <span className="text-sm font-medium text-foreground">4.9/5</span>
            <span className="text-sm text-muted-foreground">
              from 500+ reviews
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            Join thousands of satisfied patients who trust us with their heart
            health
          </p>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
