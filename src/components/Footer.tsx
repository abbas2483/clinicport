import {
  Heart,
  Phone,
  Mail,
  MapPin,
  Globe,
  MessageCircle,
  Camera,
  Users,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";
import { Button } from "@/components/ui/button";

const Footer = () => {
  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Our Doctors", href: "/doctors" },
    { name: "Services", href: "/services" },
    { name: "Reviews", href: "/reviews" },
    { name: "Contact", href: "/contact" },
  ];

  const services = [
    { name: "Heart Surgery", href: "/services" },
    { name: "Cardiac Monitoring", href: "/services" },
    { name: "Preventive Cardiology", href: "/services" },
    { name: "Diagnostic Testing", href: "/services" },
    { name: "Cardiac Rehabilitation", href: "/services" },
  ];

  const legalLinks = [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "FAQ", href: "/faq" },
    { name: "Insurance", href: "/insurance" },
  ];

  const socialLinks = [
    { name: "Facebook", icon: Globe, href: "#" },
    { name: "Twitter", icon: MessageCircle, href: "#" },
    { name: "Instagram", icon: Camera, href: "#" },
    { name: "LinkedIn", icon: Users, href: "#" },
  ];

  return (
    <footer className="relative bg-secondary text-secondary-foreground overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/8 rounded-full blur-[200px]" />

      {/* CTA Banner */}
      <div className="relative border-b border-white/5">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-14">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 rounded-2xl bg-primary/10 border border-primary/15 p-8 sm:p-10">
            <div className="text-center md:text-left">
              <h3 className="text-2xl sm:text-3xl font-bold text-secondary-foreground mb-2">
                Ready to Take Care of Your Heart?
              </h3>
              <p className="text-secondary-foreground/70 text-sm sm:text-base" style={{ fontFamily: 'var(--font-sans)' }}>
                Schedule your consultation today and let our experts guide you to better heart health.
              </p>
            </div>
            <Button
              asChild
              size="lg"
              className="rounded-full px-8 font-semibold shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-all duration-300 whitespace-nowrap"
            >
              <Link to="/contact">
                Book Appointment
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="relative mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="mb-6 flex items-center gap-3">
              <img src={logo} alt="Medicare Cardiology" className="h-11 w-11" />
              <div className="flex flex-col">
                <span className="text-xl font-bold" style={{ fontFamily: 'var(--font-sans)' }}>
                  MEDI<span className="text-primary">CARE</span>
                </span>
                <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-secondary-foreground/50">
                  Cardiology Center
                </span>
              </div>
            </div>
            <p className="mb-6 text-sm leading-relaxed text-secondary-foreground/60" style={{ fontFamily: 'var(--font-sans)' }}>
              Providing world-class cardiac care with cutting-edge technology
              and experienced professionals dedicated to your heart health.
            </p>
            <div className="space-y-3" style={{ fontFamily: 'var(--font-sans)' }}>
              <div className="flex items-center gap-3 text-sm text-secondary-foreground/70">
                <Phone className="h-4 w-4 text-primary" />
                <span>0-800-777-2331</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-secondary-foreground/70">
                <Mail className="h-4 w-4 text-primary" />
                <span>info@medicare.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-secondary-foreground/70">
                <MapPin className="h-4 w-4 text-primary" />
                <span>27th Avenue, New York, W2 3XE</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-sm font-bold uppercase tracking-wider text-secondary-foreground/80" style={{ fontFamily: 'var(--font-sans)' }}>
              Quick Links
            </h3>
            <ul className="space-y-3" style={{ fontFamily: 'var(--font-sans)' }}>
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-sm text-secondary-foreground/60 transition-colors duration-300 hover:text-primary"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <h3 className="mb-6 text-sm font-bold uppercase tracking-wider text-secondary-foreground/80" style={{ fontFamily: 'var(--font-sans)' }}>
              Our Services
            </h3>
            <ul className="space-y-3" style={{ fontFamily: 'var(--font-sans)' }}>
              {services.map((service) => (
                <li key={service.name}>
                  <Link
                    to={service.href}
                    className="text-sm text-secondary-foreground/60 transition-colors duration-300 hover:text-primary"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter + Social */}
          <div>
            <h3 className="mb-6 text-sm font-bold uppercase tracking-wider text-secondary-foreground/80" style={{ fontFamily: 'var(--font-sans)' }}>
              Stay Connected
            </h3>
            <p className="mb-4 text-sm text-secondary-foreground/60" style={{ fontFamily: 'var(--font-sans)' }}>
              Subscribe for health tips, news, and updates.
            </p>
            <div className="mb-6 space-y-2" style={{ fontFamily: 'var(--font-sans)' }}>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-secondary-foreground placeholder:text-secondary-foreground/40 focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/30 transition-all duration-300"
              />
              <Button size="sm" className="w-full rounded-xl font-semibold">
                Subscribe
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex gap-2.5">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/8 bg-white/5 text-secondary-foreground/50 transition-all duration-300 hover:border-primary/30 hover:bg-primary hover:text-primary-foreground"
                    aria-label={social.name}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>

            {/* Legal */}
            <ul className="mt-6 space-y-2" style={{ fontFamily: 'var(--font-sans)' }}>
              {legalLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-xs text-secondary-foreground/50 transition-colors duration-300 hover:text-primary"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-xs text-secondary-foreground/40 sm:flex-row sm:px-8" style={{ fontFamily: 'var(--font-sans)' }}>
          <div className="flex items-center gap-2">
            <Heart className="h-3.5 w-3.5 text-primary animate-heartbeat" />
            <span>© 2024 Medicare Cardiology Center. All rights reserved.</span>
          </div>
          <span>Designed with care for better heart health.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
