import { Heart, Menu } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";

const Navigation = () => {
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Doctors", href: "/doctors" },
    { name: "Services", href: "/services" },
    { name: "Reviews", href: "/reviews" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <img src={logo} alt="Medicare Cardiology" className="h-10 w-10" />
          <div className="flex flex-col">
            <span className="text-xl font-bold text-foreground">
              MEDI<span className="text-primary">CARE</span>
            </span>
            <span className="text-xs tracking-wider text-muted-foreground">
              CARDIOLOGY CENTER
            </span>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className="text-sm font-medium text-foreground transition-colors duration-300 hover:text-primary"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden md:block">
          <Button
            asChild
            size="sm"
            className="px-6 py-0 text-sm font-semibold normal-case"
          >
            <Link to="/contact" className="flex items-center gap-2 normal-case">
              <Heart className="h-4 w-4" />
              Book Appointment
            </Link>
          </Button>
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-10 w-10 rounded-full border border-border/70"
                aria-label="Toggle menu"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-xs sm:max-w-sm">
              <div className="mt-8 flex flex-col gap-6">
                {navLinks.map((link) => (
                  <SheetClose asChild key={link.name}>
                    <Link
                      to={link.href}
                      className="text-lg font-semibold text-foreground transition-colors duration-300 hover:text-primary"
                    >
                      {link.name}
                    </Link>
                  </SheetClose>
                ))}
              </div>
              <SheetClose asChild>
                <Button asChild size="lg" className="mt-10 w-full normal-case">
                  <Link
                    to="/contact"
                    className="flex items-center justify-center gap-2 normal-case"
                  >
                    <Heart className="h-5 w-5" />
                    Book Appointment
                  </Link>
                </Button>
              </SheetClose>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
