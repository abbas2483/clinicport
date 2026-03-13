import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { HelpCircle, MessageCircle, Phone, Mail, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const FAQ = () => {
  const faqs = [
    {
      id: "item-1",
      question: "What should I expect during my first cardiology appointment?",
      answer:
        "During your first visit, our cardiologist will review your medical history, discuss your symptoms, perform a physical examination, and may order tests such as an ECG or echocardiogram. The appointment typically lasts 45-60 minutes. Please bring a list of current medications, previous test results, and your insurance information.",
    },
    {
      id: "item-2",
      question: "How do I prepare for a cardiac stress test?",
      answer:
        "Avoid caffeine, smoking, and heavy meals for 3-4 hours before the test. Wear comfortable walking shoes and loose-fitting clothes. Continue taking prescribed medications unless specifically instructed otherwise. The test typically takes 2-3 hours.",
    },
    {
      id: "item-3",
      question: "What insurance plans do you accept?",
      answer:
        "We accept most major insurance plans including Blue Cross Blue Shield, Aetna, Cigna, UnitedHealthcare, Medicare, and Medicaid. Our billing team can also help verify your benefits before your appointment.",
    },
    {
      id: "item-4",
      question: "When should I seek emergency cardiac care?",
      answer:
        "Seek immediate emergency care if you experience chest pain lasting more than a few minutes, shortness of breath, severe dizziness, fainting, rapid or irregular heartbeat, or symptoms of a heart attack. For non-emergency concerns, call our 24/7 nurse line.",
    },
    {
      id: "item-5",
      question: "How often should I have cardiac screenings?",
      answer:
        "For adults over 40 with risk factors (family history, diabetes, high blood pressure, smoking), annual screenings are recommended. Those without risk factors may need screening every 2-3 years. Your cardiologist will create a personalized screening schedule.",
    },
    {
      id: "item-6",
      question: "Do you offer telemedicine consultations?",
      answer:
        "Yes, we offer telemedicine consultations for follow-up appointments, medication management, and certain types of consultations. Initial evaluations typically require an in-person visit. Appointments can be scheduled through our patient portal or by calling our office.",
    },
  ];

  const contactOptions = [
    {
      icon: Phone,
      title: "Call Us",
      description: "Speak with our team",
      action: "0-800-777-2331",
      available: "24/7 Emergency Line",
      color: "text-rose-600 bg-rose-500/10",
    },
    {
      icon: Mail,
      title: "Email Us",
      description: "Send us a message",
      action: "info@medicare.com",
      available: "Response within 24 hours",
      color: "text-emerald-600 bg-emerald-500/10",
    },
    {
      icon: MessageCircle,
      title: "Live Chat",
      description: "Chat with support",
      action: "Start Chat",
      available: "Mon-Fri 8AM-6PM",
      color: "text-blue-600 bg-blue-500/10",
    },
  ];

  return (
    <section id="faq" className="scroll-mt-24 py-24 sm:py-32 bg-background relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/3 rounded-full blur-[120px]" />

      <div className="relative mx-auto w-full max-w-4xl px-5 sm:px-8">
        <div className="mb-16 text-center sm:mb-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-primary mb-6" style={{ fontFamily: 'var(--font-sans)' }}>
            Common Questions
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-5">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground leading-relaxed" style={{ fontFamily: 'var(--font-sans)' }}>
            Find answers to common questions about our cardiac care services,
            procedures, and what to expect.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="mb-16">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq) => (
              <AccordionItem
                key={faq.id}
                value={faq.id}
                className="rounded-xl border-0 bg-card shadow-card px-6 data-[state=open]:shadow-card-hover transition-shadow duration-300"
              >
                <AccordionTrigger className="text-left text-foreground hover:text-primary hover:no-underline py-5" style={{ fontFamily: 'var(--font-sans)' }}>
                  <div className="flex items-start gap-3">
                    <HelpCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary/60" />
                    <span className="font-semibold text-[15px]">{faq.question}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="ml-8 pb-5 text-muted-foreground leading-relaxed text-sm" style={{ fontFamily: 'var(--font-sans)' }}>
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Still Have Questions */}
        <div className="text-center">
          <h3 className="mb-8 text-2xl font-bold text-foreground">
            Still Have Questions?
          </h3>

          <div className="mb-10 grid gap-4 md:grid-cols-3">
            {contactOptions.map((option) => {
              const Icon = option.icon;
              return (
                <Card
                  key={option.title}
                  className="group border-0 bg-card shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-1"
                >
                  <CardContent className="p-6 text-center">
                    <div className={`mb-3 inline-flex h-12 w-12 items-center justify-center rounded-xl ${option.color} transition-transform duration-300 group-hover:scale-110`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <h4 className="mb-1 font-bold text-foreground" style={{ fontFamily: 'var(--font-serif)' }}>
                      {option.title}
                    </h4>
                    <p className="mb-2 text-sm text-muted-foreground" style={{ fontFamily: 'var(--font-sans)' }}>
                      {option.description}
                    </p>
                    <p className="mb-2 font-semibold text-foreground text-sm" style={{ fontFamily: 'var(--font-sans)' }}>
                      {option.action}
                    </p>
                    <p className="text-xs text-muted-foreground" style={{ fontFamily: 'var(--font-sans)' }}>
                      {option.available}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <Button asChild size="lg" className="rounded-full px-8 font-semibold shadow-lg shadow-primary/20">
            <Link to="/contact">
              Schedule a Consultation
              <ArrowRight className="h-4 w-4 ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
