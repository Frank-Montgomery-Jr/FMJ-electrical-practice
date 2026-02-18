import { Zap } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-navy-dark py-12 border-t border-navy-light/20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-amber" />
            <span className="font-display text-lg font-bold text-primary-foreground">
              FMJ <span className="text-amber">Electrical</span> Contracting, Inc.
            </span>
          </div>
          <p className="text-primary-foreground/50 text-sm text-center">
            Licensed in Pennsylvania · Delaware · New Jersey
          </p>
          <p className="text-primary-foreground/40 text-xs">
            © {new Date().getFullYear()} FMJ Electrical Contracting, Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
