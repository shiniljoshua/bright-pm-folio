import { Button } from "@/components/ui/button";
import { Download, ArrowRight } from "lucide-react";
import heroIllustration from "@/assets/hero-illustration.png";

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
      <div className="container mx-auto max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-primary font-semibold tracking-wide uppercase text-sm mb-4 animate-fade-up">
              Aspiring Product Manager
            </p>
            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground leading-[1.08] mb-6 animate-fade-up"
              style={{ animationDelay: "0.1s" }}
            >
              Bridging the Gap between{" "}
              <span className="text-primary">User Needs</span> and{" "}
              <span className="text-primary">Business Goals</span>.
            </h1>
            <p
              className="text-lg text-muted-foreground max-w-md mb-10 animate-fade-up leading-relaxed"
              style={{ animationDelay: "0.2s" }}
            >
              Transitioning into Product Management with a passion for turning
              complex problems into elegant, user-centered solutions.
            </p>
            <div
              className="flex flex-wrap gap-4 animate-fade-up"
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
          <div className="hidden md:flex justify-center animate-fade-up" style={{ animationDelay: "0.2s" }}>
            <img
              src={heroIllustration}
              alt="Product Discovery illustration showing a person brainstorming ideas"
              width={480}
              height={368}
              className="w-full max-w-md"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
