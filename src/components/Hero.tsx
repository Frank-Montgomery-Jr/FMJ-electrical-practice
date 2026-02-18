import { ArrowRight, Shield, Zap } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-hero-overlay" />

      <div className="container mx-auto px-4 relative z-10 pt-20">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 mb-6">
            <Shield className="w-5 h-5 text-amber" />
            <span className="text-sm font-semibold uppercase tracking-widest text-amber">
              Licensed &amp; Insured
            </span>
          </div>

          <h1 className="font-display text-5xl md:text-7xl font-bold leading-[1.05] text-primary-foreground mb-6">
            Powering Your World{" "}
            <span className="text-gradient">With Precision</span>
          </h1>

          <p className="text-lg md:text-xl text-primary-foreground/75 mb-8 max-w-lg leading-relaxed">
            FMJ Electrical Contracting, Inc. — your trusted electrical experts serving Philadelphia, Delaware, and New Jersey. Commercial &amp; residential.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 bg-amber text-accent-foreground px-8 py-4 rounded font-bold text-base hover:bg-amber-light transition-colors shadow-amber"
            >
              Get a Free Estimate
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 border-2 border-primary-foreground/30 text-primary-foreground px-8 py-4 rounded font-bold text-base hover:border-amber hover:text-amber transition-colors"
            >
              Our Services
            </a>
          </div>

          <div className="mt-12 flex items-center gap-6 text-primary-foreground/60 text-sm">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber" />
              <span>PA · DE · NJ Licensed</span>
            </div>
            <div className="w-px h-4 bg-primary-foreground/20" />
            <span>4 Service Vans</span>
            <div className="w-px h-4 bg-primary-foreground/20" />
            <span>24/7 Emergency</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
