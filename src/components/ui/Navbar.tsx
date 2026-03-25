import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { Sheet, SheetTrigger, SheetContent } from "@/components/ui/sheet";
import { CohortLogo } from "@/components/ui/CohortLogo";
import { Menu } from "lucide-react";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export function Navbar() {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const location = useLocation();

  const handleLinkClick = () => {
    setIsSheetOpen(false);
  };

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#131314]/60 backdrop-blur-xl px-6 lg:px-12 py-4 flex items-center justify-between">
      <Link to="/" className="flex items-center">
        <CohortLogo height={28} className="text-foreground" />
      </Link>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center gap-1">
        {navLinks.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={`font-sans text-sm tracking-wide px-4 py-2 transition-colors ${
              isActive(link.to)
                ? "text-secondary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {link.label}
          </Link>
        ))}
        <Link
          to="/contact"
          className="ml-4 font-sans text-xs font-semibold uppercase tracking-widest px-5 py-2.5 bg-gradient-to-r from-secondary to-secondary-strong text-secondary-foreground rounded-sm transition-opacity hover:opacity-90"
        >
          Partner With Us
        </Link>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden">
        <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
          <SheetTrigger asChild>
            <button className="p-2 text-foreground">
              <Menu className="h-6 w-6" />
            </button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-72 bg-[#131314] border-r border-outline-variant/15">
            <div className="flex flex-col gap-1 p-6 pt-12">
              <Link to="/" className="flex items-center mb-8" onClick={handleLinkClick}>
                <CohortLogo height={28} className="text-foreground" />
              </Link>
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`font-sans text-base py-3 transition-colors ${
                    isActive(link.to)
                      ? "text-secondary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  onClick={handleLinkClick}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/contact"
                className="mt-6 font-sans text-xs font-semibold uppercase tracking-widest px-5 py-3 bg-gradient-to-r from-secondary to-secondary-strong text-secondary-foreground rounded-sm text-center transition-opacity hover:opacity-90"
                onClick={handleLinkClick}
              >
                Partner With Us
              </Link>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
}
