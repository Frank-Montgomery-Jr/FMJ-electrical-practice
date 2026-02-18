import { MapPin } from "lucide-react";

const areas = [
  {
    state: "Pennsylvania",
    abbr: "PA",
    areas: ["Philadelphia", "Bucks County", "Montgomery County", "Delaware County", "Chester County"],
  },
  {
    state: "Delaware",
    abbr: "DE",
    areas: ["New Castle County", "Wilmington", "Newark", "Dover", "Middletown"],
  },
  {
    state: "New Jersey",
    abbr: "NJ",
    areas: ["Camden County", "Burlington County", "Gloucester County", "Cherry Hill", "Moorestown"],
  },
];

const ServiceAreas = () => {
  return (
    <section id="areas" className="py-20 md:py-28 bg-navy-gradient">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold uppercase tracking-widest text-amber">Where We Work</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-3 text-primary-foreground">
            Service Areas
          </h2>
          <p className="mt-4 text-primary-foreground/60 max-w-xl mx-auto">
            Licensed and operating across three states with a fleet of 4 fully-equipped service vans for fast response times.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {areas.map((area) => (
            <div
              key={area.abbr}
              className="bg-navy-light/40 border border-primary-foreground/10 rounded-lg p-8 backdrop-blur-sm"
            >
              <div className="flex items-center gap-3 mb-6">
                <MapPin className="w-6 h-6 text-amber" />
                <h3 className="font-display text-2xl font-bold text-primary-foreground">
                  {area.state}
                  <span className="text-amber ml-2 text-lg">({area.abbr})</span>
                </h3>
              </div>
              <ul className="space-y-3">
                {area.areas.map((name) => (
                  <li key={name} className="flex items-center gap-2 text-primary-foreground/70 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber" />
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceAreas;
