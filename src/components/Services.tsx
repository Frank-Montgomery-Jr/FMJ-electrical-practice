import { Lightbulb, Building2, Home, Wrench, ShieldCheck, Cable } from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Commercial Electrical",
    description: "Complete commercial electrical services including new construction, tenant fit-outs, and code compliance.",
  },
  {
    icon: Home,
    title: "Residential Electrical",
    description: "Panel upgrades, rewiring, lighting installations, and whole-home electrical solutions.",
  },
  {
    icon: Lightbulb,
    title: "Lighting Design",
    description: "Energy-efficient LED retrofits, interior/exterior lighting design, and smart lighting systems.",
  },
  {
    icon: ShieldCheck,
    title: "Electrical Inspections",
    description: "Thorough inspections, code compliance reviews, and safety certifications for any property.",
  },
  {
    icon: Wrench,
    title: "Troubleshooting & Repair",
    description: "Fast diagnostics and expert repair for any electrical issue — available for emergency calls.",
  },
  {
    icon: Cable,
    title: "Wiring & Cabling",
    description: "Structured cabling, data/voice wiring, and new circuit installations for modern needs.",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold uppercase tracking-widest text-amber">What We Do</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-3 text-foreground">
            Our Services
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            From residential repairs to large commercial projects, FMJ delivers safe, code-compliant electrical work — on time, every time.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="group bg-card border border-border rounded-lg p-8 hover:border-amber/40 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-12 h-12 bg-amber/10 rounded-lg flex items-center justify-center mb-5 group-hover:bg-amber/20 transition-colors">
                <service.icon className="w-6 h-6 text-amber" />
              </div>
              <h3 className="font-display text-xl font-semibold mb-3 text-card-foreground">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
