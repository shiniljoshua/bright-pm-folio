import { useScrollFadeIn } from "@/hooks/useScrollFadeIn";
import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "FinFlow Dashboard",
    description: "Led the redesign of a fintech analytics dashboard used by 50K+ users, improving task completion rate by 34%.",
    industry: "Fintech",
    badgeColor: "bg-emerald-50 text-emerald-700",
    image: "/images/project-fintech.jpg",
  },
  {
    title: "ShopEase Mobile App",
    description: "Drove 0→1 development of a mobile commerce app, reaching 100K downloads within 3 months of launch.",
    industry: "E-Commerce",
    badgeColor: "bg-amber-50 text-amber-700",
    image: "/images/project-ecommerce.jpg",
  },
  {
    title: "HealthTrack Platform",
    description: "Managed a cross-functional team to build a patient engagement platform adopted by 12 healthcare providers.",
    industry: "Healthcare",
    badgeColor: "bg-sky-50 text-sky-700",
    image: "/images/project-health.jpg",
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
          A selection of products I've shaped, from discovery through delivery.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div key={project.title} className="card-portfolio p-0 overflow-hidden group">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full mb-3 ${project.badgeColor}`}>
                  {project.industry}
                </span>
                <h3 className="text-lg font-bold text-foreground mb-2 font-body">{project.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
