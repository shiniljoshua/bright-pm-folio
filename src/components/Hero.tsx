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
    <section className="min-h-screen flex items-center px-6 md:px-8" style={{ paddingTop: "12rem", paddingBottom: "12rem" }}>
      <div className="container mx-auto max-w-3xl text-center">
        <p className="text-primary font-semibold tracking-widest uppercase text-xs mb-6 animate-fade-up">
          Aspiring Product Manager
        </p>
        <h1
          className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-foreground mb-8 animate-fade-up"
          style={{ animationDelay: "0.1s", lineHeight: 1.05, letterSpacing: "-0.03em" }}
        >
          A simple wish{" "}
          <span className="text-primary">building products people love</span>
          <span className="text-primary" style={{ fontSize: '0.6em', verticalAlign: '0.15em', marginLeft: '0.1em' }}>●</span>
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
          <p className="text-sm italic text-muted-foreground">
            "Ideas are easy. Execution is everything." <span className="not-italic font-medium text-primary/70">— John Doerr</span>
          </p>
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
    </section>
  );
};

export default Hero;
