import { Button } from "@/components/ui/button";
import { Download, ArrowRight } from "lucide-react";
import heroBg from "@/assets/hero-bg.png";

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
    <section className="section-padding min-h-[90vh] flex items-center relative overflow-hidden">
      {/* PM-themed background illustration */}
      <div
        className="absolute inset-0 z-0 opacity-[0.15]"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="container mx-auto max-w-3xl text-center relative z-10">
        <p className="text-primary font-semibold tracking-wide uppercase text-sm mb-4 animate-fade-up">
          Aspiring Product Manager
        </p>
        <h1
          className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground leading-[1.08] mb-6 animate-fade-up"
          style={{ animationDelay: "0.1s" }}
        >
          A simple wish{" "}
          <span className="text-primary">building products people love</span>
        </h1>
        <p
          className="text-lg text-muted-foreground max-w-xl mx-auto mb-8 animate-fade-up leading-relaxed"
          style={{ animationDelay: "0.2s" }}
        >
          7+ years of technical firefighting meets a new mission. By blending operational grit with AI-driven strategy, my simple wish is to build the products people genuinely trust.
        </p>

        {/* Quote */}
        <div
          className="mb-8 animate-fade-up"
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
