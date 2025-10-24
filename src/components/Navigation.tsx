import { Heart } from "lucide-react";
import logo from "@/assets/logo.png";

const Navigation = () => {
  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About Us", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img src={logo} alt="Medicare Cardiology" className="h-10 w-10" />
            <div className="flex flex-col">
              <span className="text-xl font-bold text-foreground">MEDI<span className="text-primary">CARE</span></span>
              <span className="text-xs text-muted-foreground tracking-wider">CARDIOLOGY CENTER</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-foreground hover:text-primary transition-colors duration-300"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-2 bg-primary text-primary-foreground rounded-full text-sm font-semibold hover:bg-primary/90 transition-all duration-300 hover:shadow-lg"
            >
              <Heart className="h-4 w-4" />
              Book Appointment
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
