import { useState } from "react";
import { Phone, Menu, X } from "lucide-react";

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: "Services", href: "#services" },
    { label: "Service Areas", href: "#areas" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-navy-dark/95 backdrop-blur-sm border-b border-navy-light/30">
      <div className="container mx-auto px-4 flex items-center justify-between h-16 md:h-20">
        <a href="#" className="font-display text-xl md:text-2xl font-bold tracking-wide text-primary-foreground">
          FMJ <span className="text-amber">Electrical</span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium uppercase tracking-wider text-primary-foreground/80 hover:text-amber transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href="tel:+1234567890"
            className="flex items-center gap-2 bg-amber text-accent-foreground px-5 py-2.5 rounded font-semibold text-sm hover:bg-amber-light transition-colors shadow-amber"
          >
            <Phone className="w-4 h-4" />
            Call Now
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-primary-foreground"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <nav className="md:hidden bg-navy-dark border-t border-navy-light/20 px-4 pb-6 pt-2">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-3 text-sm font-medium uppercase tracking-wider text-primary-foreground/80 hover:text-amber transition-colors border-b border-navy-light/10"
            >
              {item.label}
            </a>
          ))}
          <a
            href="tel:+1234567890"
            className="mt-4 flex items-center justify-center gap-2 bg-amber text-accent-foreground px-5 py-3 rounded font-semibold text-sm"
          >
            <Phone className="w-4 h-4" />
            Call Now
          </a>
        </nav>
      )}
    </header>
  );
};

export default Header;
