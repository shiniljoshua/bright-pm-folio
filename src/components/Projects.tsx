import { useScrollFadeIn } from "@/hooks/useScrollFadeIn";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "FinFlow Dashboard",
    problem: "Users struggled with fragmented analytics across multiple tools.",
    solution: "Designed a unified fintech dashboard improving task completion by 34%.",
    industry: "Fintech",
  },
  {
    title: "ShopEase Mobile App",
    problem: "High cart abandonment due to a complex checkout experience.",
    solution: "Built a 2-step checkout flow, driving 100K downloads in 3 months.",
    industry: "E-Commerce",
  },
  {
    title: "HealthTrack Platform",
    problem: "Healthcare providers lacked a centralized patient engagement tool.",
    solution: "Led a cross-functional team to deliver a platform adopted by 12 providers.",
    industry: "Healthcare",
  },
];

const Projects = () => {
  const { ref, isVisible } = useScrollFadeIn();

  return (
    <section id="projects" className="section-padding section-alt">
      <div
        ref={ref}
        className={`container mx-auto max-w-5xl transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-center">
          Project Gallery
        </h2>
        <p className="text-muted-foreground text-center mb-12 max-w-lg mx-auto">
          A selection of products I've shaped — from discovery through delivery.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div key={project.title} className="card-portfolio flex flex-col justify-between">
              <div>
                <span className="inline-block text-xs font-semibold px-2.5 py-1 rounded-full mb-4 bg-primary/10 text-primary">
                  {project.industry}
                </span>
                <h3 className="text-lg font-bold text-foreground mb-3">{project.title}</h3>
                <div className="space-y-2 mb-6">
                  <p className="text-sm text-muted-foreground">
                    <span className="font-semibold text-foreground">Problem:</span> {project.problem}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    <span className="font-semibold text-foreground">Solution:</span> {project.solution}
                  </p>
                </div>
              </div>
              <Button variant="hero-outline" size="sm" className="w-full">
                View Case Study <ArrowRight size={14} className="ml-1" />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
