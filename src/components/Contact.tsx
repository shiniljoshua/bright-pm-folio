import { Linkedin, Github, Mail, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

const WhatsAppIcon = ({ size = 20 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const socials = [
  { icon: Linkedin, href: "https://www.linkedin.com/in/shinil-joshua/", label: "LinkedIn" },
  { icon: Github, href: "https://github.com/shiniljoshua", label: "GitHub" },
  { icon: Mail, href: "https://mail.google.com/mail/?view=cm&fs=1&to=shinil.joshua.mji@gmail.com", label: "Email" },
  { icon: WhatsAppIcon, href: "https://wa.me/919995637445", label: "WhatsApp" },
];

const Contact = () => {
  const handleDownloadCV = () => {
    const link = document.createElement("a");
    link.href = "/resume.pdf";
    link.download = "Shinil_Joshua_Resume.pdf";
    link.click();
  };

  return (
    <footer id="contact" className="section-padding border-t border-border/50 relative overflow-hidden">
      {/* Subtle gradient */}
      <div className="absolute inset-0 gradient-mesh-hero opacity-50" />

      <div className="container mx-auto max-w-3xl text-center relative z-10">
        <div className="inline-flex items-center gap-2 mb-3">
          <span className="w-8 h-px bg-primary/40" />
          <p className="text-primary font-semibold tracking-widest uppercase text-xs">
            Get in Touch
          </p>
          <span className="w-8 h-px bg-primary/40" />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Let's Connect
        </h2>
        <p className="text-muted-foreground mb-10 max-w-md mx-auto">
          Open to new opportunities, collaborations, and conversations about product.
        </p>

        <Button variant="hero" size="lg" onClick={handleDownloadCV} className="mb-10">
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
              className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 hover:shadow-[0_0_20px_-4px_hsl(var(--primary)/0.2)] transition-all duration-500 ease-in-out"
            >
              <s.icon size={20} />
            </a>
          ))}
        </div>

        {/* Divider */}
        <div className="mt-14 mb-6 mx-auto w-12 h-px shimmer-line" />

        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Shinil Joshua. Built with care.
        </p>
      </div>
    </footer>
  );
};

export default Contact;
