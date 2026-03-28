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
    window.addEventListener("scroll", onScroll, { passive: true });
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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-in-out ${
        scrolled
          ? "bg-background/70 backdrop-blur-2xl border-b border-border/50 shadow-[0_1px_20px_-6px_rgba(0,0,0,0.05)]"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto max-w-5xl flex items-center justify-between h-16 px-6">
        <a href="#" className="group flex items-center gap-2">
          <span className="text-foreground font-semibold uppercase" style={{ letterSpacing: '0.12em', fontSize: '1.05rem' }}>
            Shinil Joshua
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-primary opacity-80 group-hover:scale-150 transition-transform duration-500 ease-in-out" />
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-all duration-500 ease-in-out relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1.5px] after:bg-primary/40 after:transition-all after:duration-500 after:ease-in-out hover:after:w-full"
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
        <div className="md:hidden bg-background/95 backdrop-blur-2xl border-b border-border px-6 pb-4 space-y-3">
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
