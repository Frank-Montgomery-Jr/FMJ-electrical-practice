import { useState } from "react";
import { Phone, Mail, MapPin, Send } from "lucide-react";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold uppercase tracking-widest text-amber">Get In Touch</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-3 text-foreground">
            Request a Free Estimate
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Ready to get started? Reach out and we'll respond within 24 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 max-w-5xl mx-auto">
          {/* Contact info */}
          <div className="lg:col-span-2 space-y-8">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-amber/10 rounded-lg flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-amber" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground">Phone</h4>
                <a href="tel:+1234567890" className="text-muted-foreground hover:text-amber transition-colors">
                  (123) 456-7890
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-amber/10 rounded-lg flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-amber" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground">Email</h4>
                <a href="mailto:info@fmjelectrical.com" className="text-muted-foreground hover:text-amber transition-colors">
                  info@fmjelectrical.com
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-amber/10 rounded-lg flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-amber" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground">Service Areas</h4>
                <p className="text-muted-foreground">Philadelphia, PA · Delaware · New Jersey</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="bg-card border border-amber/30 rounded-lg p-10 text-center border-amber-glow">
                <div className="w-14 h-14 bg-amber/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Send className="w-7 h-7 text-amber" />
                </div>
                <h3 className="font-display text-2xl font-bold text-foreground">Thank You!</h3>
                <p className="text-muted-foreground mt-2">We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-card border border-border rounded-lg p-8 space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">Name</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-2.5 rounded border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">Phone</label>
                    <input
                      type="tel"
                      required
                      className="w-full px-4 py-2.5 rounded border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
                      placeholder="(555) 555-5555"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Email</label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-2.5 rounded border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Message</label>
                  <textarea
                    required
                    rows={4}
                    className="w-full px-4 py-2.5 rounded border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-amber text-accent-foreground py-3 rounded font-bold text-sm hover:bg-amber-light transition-colors shadow-amber"
                >
                  Send Request
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
