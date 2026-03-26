import { Linkedin, Github, Mail, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

const socials = [
  { icon: Linkedin, href: "https://www.linkedin.com/in/shinil-joshua/", label: "LinkedIn" },
  { icon: Github, href: "https://github.com/shiniljoshua", label: "GitHub" },
  { icon: Mail, href: "mailto:shinil.joshua.mji@gmail.com", label: "Email" },
];

const Contact = () => {
  const handleDownloadCV = () => {
    const link = document.createElement("a");
    link.href = "/resume.pdf";
    link.download = "Shinil_Joshua_Resume.pdf";
    link.click();
  };

  return (
    <footer id="contact" className="section-padding border-t border-border">
      <div className="container mx-auto max-w-3xl text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Let's Connect
        </h2>
        <p className="text-muted-foreground mb-8 max-w-md mx-auto">
          Open to new opportunities, collaborations, and conversations about product.
        </p>

        <Button variant="hero" size="lg" onClick={handleDownloadCV} className="mb-8">
          <Download className="mr-1" /> Download CV
        </Button>

        <div className="flex justify-center gap-5">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 transition-colors duration-200"
            >
              <s.icon size={20} />
            </a>
          ))}
        </div>
        <p className="text-xs text-muted-foreground mt-12">
          © {new Date().getFullYear()} Shinil Joshua. Built with care.
        </p>
      </div>
    </footer>
  );
};

export default Contact;
