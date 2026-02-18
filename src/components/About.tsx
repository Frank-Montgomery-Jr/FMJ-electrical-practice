import { Truck, Award, Clock, Users } from "lucide-react";

const stats = [
  { icon: Truck, value: "4", label: "Service Vans" },
  { icon: Award, value: "3", label: "State Licenses" },
  { icon: Clock, value: "24/7", label: "Emergency Service" },
  { icon: Users, value: "100%", label: "Satisfaction" },
];

const About = () => {
  return (
    <section id="about" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-sm font-semibold uppercase tracking-widest text-amber">About Us</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mt-3 text-foreground">
              Built on Trust,{" "}
              <span className="text-gradient">Powered by Expertise</span>
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              FMJ Electrical Contracting, Inc. is a fully licensed electrical contracting company proudly serving the tri-state area — Philadelphia, Delaware, and New Jersey. With a fleet of 4 fully-equipped service vans, we're always ready to respond.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Whether it's a commercial build-out, a residential panel upgrade, or an emergency repair at 2AM — our team brings the same dedication, professionalism, and attention to code compliance to every single job.
            </p>
            <div className="mt-8">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-amber text-accent-foreground px-6 py-3 rounded font-bold text-sm hover:bg-amber-light transition-colors shadow-amber"
              >
                Work With Us
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-card border border-border rounded-lg p-6 text-center hover:border-amber/40 transition-colors"
              >
                <stat.icon className="w-8 h-8 text-amber mx-auto mb-3" />
                <div className="font-display text-3xl font-bold text-foreground">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
