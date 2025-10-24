import {
  Heart,
  Phone,
  Mail,
  MapPin,
  Globe,
  MessageCircle,
  Camera,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";
import { Button } from "@/components/ui/button";

const Footer = () => {
  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Contact", href: "/contact" },
  ];

  const services = [
    { name: "Heart Surgery", href: "/services" },
    { name: "Cardiac Monitoring", href: "/services" },
    { name: "Preventive Cardiology", href: "/services" },
    { name: "Diagnostic Testing", href: "/services" },
  ];

  const socialLinks = [
    { name: "Facebook", icon: Globe, href: "/privacy" },
    { name: "Twitter", icon: MessageCircle, href: "/terms" },
    { name: "Instagram", icon: Camera, href: "/about" },
    { name: "LinkedIn", icon: Users, href: "/careers" },
  ];

  return (
    <footer className="bg-secondary text-secondary-foreground">
      {/* Main Footer Content */}
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="mb-6 flex items-center gap-3">
              <img src={logo} alt="Medicare Cardiology" className="h-12 w-12" />
              <div className="flex flex-col">
                <span className="text-2xl font-bold">
                  MEDI<span className="text-primary">CARE</span>
                </span>
                <span className="text-xs tracking-wider text-muted-foreground">
                  CARDIOLOGY CENTER
                </span>
              </div>
            </div>
            <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
              Providing world-class cardiac care with cutting-edge technology
              and experienced professionals dedicated to your heart health.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Phone className="h-4 w-4 text-primary" />
                <span>0-800-777-2331</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 text-primary" />
                <span>info@medicare.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="h-4 w-4 text-primary" />
                <span>27th Avenue, New York, W2 3XE</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-sm text-muted-foreground transition-colors duration-300 hover:text-primary"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <h3 className="mb-6 text-lg font-semibold">Our Services</h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.name}>
                  <Link
                    to={service.href}
                    className="text-sm text-muted-foreground transition-colors duration-300 hover:text-primary"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter & Social */}
          <div>
            <h3 className="mb-6 text-lg font-semibold">Stay Connected</h3>
            <p className="mb-4 text-sm text-muted-foreground">
              Subscribe to our newsletter for health tips and updates.
            </p>
            <div className="mb-6 space-y-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <Button size="sm" className="w-full normal-case">
                Subscribe
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background/50 text-muted-foreground transition-all duration-300 hover:border-primary hover:bg-primary hover:text-primary-foreground"
                    aria-label={social.name}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border/50">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 text-sm text-muted-foreground sm:flex-row sm:px-6">
          <div className="flex items-center gap-2">
            <Heart className="h-4 w-4 text-primary" />
            <span>© 2024 Medicare Cardiology Center. All rights reserved.</span>
          </div>
          <div className="flex gap-6">
            <a
              href="/privacy"
              className="transition-colors duration-300 hover:text-primary"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              className="transition-colors duration-300 hover:text-primary"
            >
              Terms of Service
            </a>
            <a
              href="/cookies"
              className="transition-colors duration-300 hover:text-primary"
            >
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
