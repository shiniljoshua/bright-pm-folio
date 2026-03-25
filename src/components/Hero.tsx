import { Button } from "@/components/ui/button";
import { Download, ArrowRight, Quote } from "lucide-react";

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
    <section className="section-padding min-h-[90vh] flex items-center">
      <div className="container mx-auto max-w-3xl text-center">
        <p className="text-primary font-semibold tracking-wide uppercase text-sm mb-4 animate-fade-up">
          Aspiring Technical Product Manager
        </p>
        <h1
          className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground leading-[1.08] mb-6 animate-fade-up"
          style={{ animationDelay: "0.1s" }}
        >
          Execution is Everything.{" "}
          <span className="text-primary">Bridging User Needs</span> and{" "}
          <span className="text-primary">Technical Reality</span>.
        </h1>
        <p
          className="text-lg text-muted-foreground max-w-xl mx-auto mb-8 animate-fade-up leading-relaxed"
          style={{ animationDelay: "0.2s" }}
        >
          Transitioning from 7+ years of high-stakes incident management into
          Product Management — bringing user empathy, analytical rigor, and a
          bias for action.
        </p>

        {/* John Doerr Quote */}
        <div
          className="mb-10 animate-fade-up"
          style={{ animationDelay: "0.25s" }}
        >
          <div className="inline-flex items-start gap-3 bg-muted/50 rounded-xl px-6 py-4 border border-border">
            <Quote size={20} className="text-primary/40 shrink-0 mt-0.5" />
            <div className="text-left">
              <p className="text-foreground font-semibold italic leading-snug">
                "Ideas are easy. Execution is everything."
              </p>
              <p className="text-muted-foreground text-sm mt-1">— John Doerr</p>
            </div>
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
    </section>
  );
};

export default Hero;
