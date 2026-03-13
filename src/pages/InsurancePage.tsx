import Navigation from "@/components/Navigation";
import Insurance from "@/components/Insurance";
import Footer from "@/components/Footer";

const InsurancePage = () => {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero */}
      <section className="pt-24 pb-16 bg-gradient-to-b from-muted/50 to-background relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[120px]" />
        <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="text-center py-16">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-primary mb-6" style={{ fontFamily: 'var(--font-sans)' }}>
              Insurance & Billing
            </span>
            <h1 className="text-5xl sm:text-6xl font-bold text-foreground mb-6">
              Insurance & Payment
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed" style={{ fontFamily: 'var(--font-sans)' }}>
              We accept most major insurance plans and offer flexible payment options.
            </p>
          </div>
        </div>
      </section>

      <Insurance />
      <Footer />
    </div>
  );
};

export default InsurancePage;
