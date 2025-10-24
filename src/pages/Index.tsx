import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Contact from "@/components/Contact";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <Services />
      <Contact />
      
      {/* Footer */}
      <footer className="bg-secondary text-secondary-foreground py-8">
        <div className="container mx-auto px-6 text-center">
          <p className="text-sm">
            © 2024 Medicare Cardiology Center. All rights reserved. Your heart health is our priority.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
