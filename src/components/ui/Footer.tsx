import { Link } from "react-router-dom";
import { Linkedin } from "lucide-react";
import { CohortLogo } from "@/components/ui/CohortLogo";

export function Footer() {
  return (
    <footer className="w-full mt-0 bg-surface-lowest">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <CohortLogo height={28} className="text-foreground" />
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Strategic AI consultancy. Transforming enterprises with pragmatic,
              production-grade intelligence.
            </p>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <h4 className="font-sans text-xs uppercase tracking-widest font-semibold text-muted-foreground">
              Navigate
            </h4>
            <div className="flex flex-col gap-2">
              <Link to="/services" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Services
              </Link>
              <Link to="/about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                About
              </Link>
              <Link to="/contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Contact
              </Link>
            </div>
          </div>

          {/* Connect */}
          <div className="space-y-4">
            <h4 className="font-sans text-xs uppercase tracking-widest font-semibold text-muted-foreground">
              Connect
            </h4>
            <a
              href="https://www.linkedin.com/company/107527298"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-secondary transition-colors"
              aria-label="Cohort on LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-outline-variant/15">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 text-xs text-muted-foreground">
            <div>&copy; {new Date().getFullYear()} Cohort. All rights reserved.</div>
            <div>This site is for informational purposes only.</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
