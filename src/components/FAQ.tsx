import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { HelpCircle, MessageCircle, Phone, Mail } from "lucide-react";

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
        "Avoid caffeine, smoking, and heavy meals for 3-4 hours before the test. Wear comfortable walking shoes and loose-fitting clothes. Continue taking prescribed medications unless specifically instructed otherwise. If you have diabetes, discuss meal timing with our staff. The test typically takes 2-3 hours.",
    },
    {
      id: "item-3",
      question: "What insurance plans do you accept?",
      answer:
        "We accept most major insurance plans including Blue Cross Blue Shield, Aetna, Cigna, UnitedHealthcare, Medicare, and Medicaid. We recommend calling your insurance provider to verify coverage for cardiology services. Our billing team can also help verify your benefits before your appointment.",
    },
    {
      id: "item-4",
      question: "When should I seek emergency cardiac care?",
      answer:
        "Seek immediate emergency care if you experience chest pain lasting more than a few minutes, shortness of breath, severe dizziness, fainting, rapid or irregular heartbeat, or symptoms of a heart attack. For non-emergency concerns, call our 24/7 nurse line or schedule an urgent appointment.",
    },
    {
      id: "item-5",
      question: "How often should I have cardiac screenings?",
      answer:
        "For adults over 40 with risk factors (family history, diabetes, high blood pressure, smoking), annual screenings are recommended. Those without risk factors may need screening every 2-3 years. Your cardiologist will create a personalized screening schedule based on your individual risk profile.",
    },
    {
      id: "item-6",
      question: "What lifestyle changes can improve my heart health?",
      answer:
        "Key lifestyle changes include regular exercise (150 minutes of moderate activity per week), a heart-healthy diet rich in fruits and vegetables, maintaining a healthy weight, not smoking, limiting alcohol, managing stress, and getting adequate sleep. Our preventive cardiology team can help create a personalized plan.",
    },
    {
      id: "item-7",
      question: "Do you offer telemedicine consultations?",
      answer:
        "Yes, we offer telemedicine consultations for follow-up appointments, medication management, and certain types of consultations. Initial evaluations typically require an in-person visit. Telemedicine appointments can be scheduled through our patient portal or by calling our office.",
    },
    {
      id: "item-8",
      question: "How long is the recovery time after heart procedures?",
      answer:
        "Recovery time varies by procedure. Minor procedures like cardiac catheterization may require 1-2 days of rest, while heart surgery may need 6-8 weeks for full recovery. We provide detailed recovery instructions and follow-up care plans. Our cardiac rehabilitation program can help speed recovery and improve outcomes.",
    },
  ];

  const contactOptions = [
    {
      icon: Phone,
      title: "Call Us",
      description: "Speak with our team",
      action: "0-800-777-2331",
      available: "24/7 Emergency Line",
    },
    {
      icon: Mail,
      title: "Email Us",
      description: "Send us a message",
      action: "info@medicare.com",
      available: "Response within 24 hours",
    },
    {
      icon: MessageCircle,
      title: "Live Chat",
      description: "Chat with support",
      action: "Start Chat",
      available: "Mon-Fri 8AM-6PM",
    },
  ];

  return (
    <section id="faq" className="scroll-mt-24 bg-background py-20 sm:py-24">
      <div className="mx-auto w-full max-w-4xl px-4 sm:px-6">
        <div className="mb-12 text-center sm:mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.4em] text-primary sm:text-sm">
            Common Questions
          </span>
          <h2 className="mt-4 mb-4 text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto max-w-2xl text-base text-muted-foreground sm:text-lg">
            Find answers to the most common questions about our cardiac care
            services, procedures, and what to expect during your visit.
          </p>
        </div>

        <div className="mb-12">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq) => (
              <AccordionItem
                key={faq.id}
                value={faq.id}
                className="rounded-lg border border-border bg-card px-6"
              >
                <AccordionTrigger className="text-left text-foreground hover:text-primary hover:no-underline">
                  <div className="flex items-start gap-3">
                    <HelpCircle className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                    <span className="font-semibold">{faq.question}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="ml-8 pb-6 text-muted-foreground">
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

          <div className="mb-8 grid gap-4 md:grid-cols-3">
            {contactOptions.map((option) => {
              const Icon = option.icon;
              return (
                <Card
                  key={option.title}
                  className="border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <CardContent className="p-6 text-center">
                    <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h4 className="mb-1 font-semibold text-foreground">
                      {option.title}
                    </h4>
                    <p className="mb-2 text-sm text-muted-foreground">
                      {option.description}
                    </p>
                    <p className="mb-2 font-medium text-foreground">
                      {option.action}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {option.available}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <Button size="lg" className="w-full sm:w-auto">
            Schedule a Consultation
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
