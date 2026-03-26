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

        {/* John Doerr Quote */}
        <div
          className="mb-10 animate-fade-up"
          style={{ animationDelay: "0.25s" }}
        >
          <div className="relative inline-block max-w-lg">
            {/* Decorative accent line */}
            <div className="absolute -left-4 top-0 bottom-0 w-[3px] rounded-full bg-primary/30" />
            <div className="pl-4">
              <Quote size={28} className="text-primary/20 mb-2" />
              <p className="text-xl md:text-2xl font-bold italic text-foreground leading-snug tracking-tight">
                Ideas are easy.
                <br />
                <span className="text-primary">Execution is everything.</span>
              </p>
              <p className="text-muted-foreground text-sm mt-3 font-medium tracking-wide uppercase">
                — John Doerr
              </p>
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
