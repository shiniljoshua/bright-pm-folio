import { Button } from "@/components/ui/button";
import { Download, ArrowRight } from "lucide-react";

const Hero = () => {
  const handleDownloadCV = () => {
    const link = document.createElement("a");
    link.href = "/resume.pdf";
    link.download = "Shinil_Joshua_Resume.pdf";
    link.click();
  };

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center px-6 md:px-8 overflow-hidden gradient-mesh-hero" style={{ paddingTop: "12rem", paddingBottom: "12rem" }}>
      {/* Floating orbs */}
      <div className="absolute top-20 right-[15%] w-72 h-72 bg-primary/[0.04] orb" />
      <div className="absolute bottom-32 left-[10%] w-56 h-56 bg-primary/[0.03] orb" style={{ animationDelay: '-7s' }} />

      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-[0.015]" style={{
        backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
        backgroundSize: '80px 80px'
      }} />

      <div className="container mx-auto max-w-3xl text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/15 bg-primary/[0.04] mb-8 animate-fade-up">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          <span className="text-primary font-semibold tracking-widest uppercase text-[10px]">
            Aspiring Product Manager
          </span>
        </div>

        <h1
          className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-foreground mb-8 animate-fade-up"
          style={{ animationDelay: "0.1s", lineHeight: 1.05, letterSpacing: "-0.03em" }}
        >
          A simple wish{" "}
          <span className="text-primary">building products people love</span>
          <span className="inline-block w-3 h-3 md:w-4 md:h-4 rounded-full bg-primary ml-1 align-middle relative -top-1" />
        </h1>
        <p
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-up"
          style={{ animationDelay: "0.2s", lineHeight: 1.8 }}
        >
          7+ years of technical firefighting meets a new mission. By blending operational grit with AI-driven strategy, my simple wish is to build the products people genuinely trust.
        </p>

        {/* Quote */}
        <div
          className="mb-10 animate-fade-up"
          style={{ animationDelay: "0.25s" }}
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-border/60 bg-muted/30">
            <span className="text-lg text-muted-foreground/30 font-serif">"</span>
            <p className="text-sm italic text-muted-foreground">
              Ideas are easy. Execution is everything. <span className="not-italic font-medium text-primary/70">— John Doerr</span>
            </p>
            <span className="text-lg text-muted-foreground/30 font-serif">"</span>
          </div>
        </div>

        <div
          className="flex flex-wrap justify-center gap-4 animate-fade-up"
          style={{ animationDelay: "0.3s" }}
        >
          <Button variant="hero" size="lg" onClick={handleDownloadCV}>
            <Download className="mr-1" /> Download CV
          </Button>
          <Button variant="hero-outline" size="lg" onClick={scrollToProjects}>
            View Projects <ArrowRight className="ml-1" />
          </Button>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default Hero;
