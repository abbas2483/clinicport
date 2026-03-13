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
      date: "3 weeks ago",
    },
    {
      id: 2,
      name: "Maria Gonzalez",
      age: 45,
      condition: "Preventive Care Patient",
      rating: 5,
      text: "The preventive cardiology program helped me understand my heart health risks. Dr. Rodriguez created a personalized plan that has completely transformed my lifestyle and health markers.",
      date: "1 month ago",
    },
    {
      id: 3,
      name: "David Kim",
      age: 62,
      condition: "Arrhythmia Patient",
      rating: 5,
      text: "I was experiencing irregular heartbeats for months. Dr. Chen diagnosed the issue quickly and the pacemaker procedure went smoothly. I feel like I have my life back.",
      date: "2 months ago",
    },
    {
      id: 4,
      name: "Sarah Williams",
      age: 52,
      condition: "Cardiac Rehabilitation",
      rating: 5,
      text: "The cardiac rehabilitation program was incredibly comprehensive. The staff was supportive throughout my recovery journey, and I've never felt stronger or more confident about my heart health.",
      date: "6 weeks ago",
    },
    {
      id: 5,
      name: "James Mitchell",
      age: 67,
      condition: "Emergency Care Patient",
      rating: 5,
      text: "When I had my heart attack, the emergency team at Medicare Cardiology acted swiftly and professionally. Their quick response and expertise literally saved my life. Forever grateful.",
      date: "2 weeks ago",
    },
    {
      id: 6,
      name: "Lisa Anderson",
      age: 41,
      condition: "Family History Screening",
      rating: 5,
      text: "With a family history of heart disease, I was worried about my risk. The comprehensive screening and genetic counseling gave me peace of mind and a clear prevention strategy.",
      date: "1 week ago",
    },
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`h-4 w-4 ${
          index < rating ? "fill-amber-400 text-amber-400" : "text-gray-200"
        }`}
      />
    ));
  };

  return (
    <section id="testimonials" className="scroll-mt-24 py-24 sm:py-32 bg-background relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-primary/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/3 rounded-full blur-[120px]" />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="mb-16 text-center sm:mb-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-primary mb-6" style={{ fontFamily: 'var(--font-sans)' }}>
            Patient Stories
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-5">
            Real Stories from Real Patients
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground leading-relaxed" style={{ fontFamily: 'var(--font-sans)' }}>
            Hear directly from our patients about their experiences and how our
            care has impacted their lives.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card
              key={testimonial.id}
              className="group border-0 bg-card shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-1 overflow-hidden relative"
            >
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary/0 via-primary/40 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <CardContent className="p-6">
                {/* Stars + Quote */}
                <div className="mb-4 flex items-start justify-between">
                  <div className="flex items-center gap-0.5">
                    {renderStars(testimonial.rating)}
                  </div>
                  <Quote className="h-8 w-8 text-primary/10 group-hover:text-primary/20 transition-colors duration-300" />
                </div>

                {/* Quote text */}
                <blockquote className="mb-5 text-sm leading-relaxed text-muted-foreground" style={{ fontFamily: 'var(--font-sans)' }}>
                  "{testimonial.text}"
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-border/50">
                  <Avatar className="h-11 w-11 ring-2 ring-primary/10">
                    <AvatarFallback className="bg-primary/8 text-primary text-sm font-bold" style={{ fontFamily: 'var(--font-sans)' }}>
                      {testimonial.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1" style={{ fontFamily: 'var(--font-sans)' }}>
                    <h4 className="text-sm font-semibold text-foreground">
                      {testimonial.name}
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      {testimonial.condition} · Age {testimonial.age}
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground/60" style={{ fontFamily: 'var(--font-sans)' }}>
                    {testimonial.date}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Overall rating */}
        <div className="mt-14 text-center">
          <div className="inline-flex flex-col items-center gap-3 rounded-2xl bg-muted/50 px-8 py-5">
            <div className="flex items-center gap-1.5">{renderStars(5)}</div>
            <div style={{ fontFamily: 'var(--font-sans)' }}>
              <span className="text-lg font-bold text-foreground">4.9/5</span>
              <span className="text-sm text-muted-foreground ml-2">from 500+ reviews</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
