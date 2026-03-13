import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, Lock, Eye, FileText, Database, UserCheck } from "lucide-react";

const PrivacyPage = () => {
  const sections = [
    {
      icon: FileText,
      title: "Information We Collect",
      content: "We collect personal information necessary to provide medical services, including name, contact details, medical history, insurance information, and other health-related data. This information is gathered during appointments, online forms, and phone consultations.",
    },
    {
      icon: Eye,
      title: "How We Use Your Information",
      content: "Your personal and medical information is used solely for providing and improving healthcare services, processing insurance claims, communicating treatment plans, and meeting legal requirements. We never sell your personal data to third parties.",
    },
    {
      icon: Lock,
      title: "Data Protection & Security",
      content: "We employ industry-standard encryption, access controls, and security protocols to protect your information. All electronic records are secured with AES-256 encryption, and access is restricted to authorized medical personnel only.",
    },
    {
      icon: UserCheck,
      title: "Your Rights",
      content: "You have the right to access, update, or request deletion of your personal information. You may also restrict processing of your data or request a copy of your records. Contact our privacy team to exercise any of these rights.",
    },
    {
      icon: Database,
      title: "Data Retention",
      content: "We retain your medical records for the period required by applicable law and medical regulations. Non-medical personal data is retained only as long as necessary to fulfill the purposes outlined in this policy.",
    },
    {
      icon: Shield,
      title: "HIPAA Compliance",
      content: "Medicare Cardiology Center is fully compliant with the Health Insurance Portability and Accountability Act (HIPAA). We maintain strict adherence to all federal and state privacy regulations regarding protected health information (PHI).",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero */}
      <section className="pt-24 pb-16 bg-gradient-to-b from-muted/50 to-background relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[120px]" />
        <div className="relative mx-auto w-full max-w-4xl px-5 sm:px-8">
          <div className="text-center py-16">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-primary mb-6" style={{ fontFamily: 'var(--font-sans)' }}>
              Privacy Policy
            </span>
            <h1 className="text-5xl sm:text-6xl font-bold text-foreground mb-6">
              Your Privacy Matters
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed" style={{ fontFamily: 'var(--font-sans)' }}>
              We are committed to protecting your personal and medical information.
            </p>
            <p className="text-sm text-muted-foreground/60 mt-4" style={{ fontFamily: 'var(--font-sans)' }}>
              Last updated: January 2024
            </p>
          </div>
        </div>
      </section>

      {/* Privacy Sections */}
      <section className="py-24 sm:py-32 bg-background">
        <div className="mx-auto w-full max-w-4xl px-5 sm:px-8 space-y-6">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <Card key={section.title} className="group border-0 bg-card shadow-card hover:shadow-card-hover transition-all duration-500 overflow-hidden relative">
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary/0 via-primary/20 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <CardContent className="p-7 flex items-start gap-5">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/8 rounded-xl flex items-center justify-center">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-foreground mb-3">{section.title}</h2>
                    <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: 'var(--font-sans)' }}>
                      {section.content}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PrivacyPage;
