import { useState, useEffect } from "react";
import { Menu, X, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "My Story", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications & Tools", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleDownloadCV = () => {
    const link = document.createElement("a");
    link.href = "/resume.pdf";
    link.download = "Shinil_Joshua_Resume.pdf";
    link.click();
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
        scrolled ? "bg-background/80 backdrop-blur-xl border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto max-w-5xl flex items-center justify-between h-16 px-6">
        <a href="#" className="text-base font-semibold text-foreground tracking-[-0.03em] uppercase" style={{ letterSpacing: '0.12em', fontSize: '0.8rem' }}>
          Shinil Joshua
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-all duration-500 ease-in-out"
            >
              {link.label}
            </a>
          ))}
          <Button variant="hero" size="sm" onClick={handleDownloadCV}>
            <Download size={14} className="mr-1" /> Download CV
          </Button>
        </div>

        <button
          className="md:hidden text-foreground"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-background/95 backdrop-blur-xl border-b border-border px-6 pb-4 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
          <Button variant="hero" size="sm" onClick={handleDownloadCV} className="w-full mt-2">
            <Download size={14} className="mr-1" /> Download CV
          </Button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
