import { useScrollFadeIn } from "@/hooks/useScrollFadeIn";
import {
  BarChart3, GitBranch, Users, Lightbulb, Kanban, PenTool, Database, Search
} from "lucide-react";

const certifications = [
  { name: "Certified Scrum Product Owner", org: "Scrum Alliance" },
  { name: "Google Analytics Certification", org: "Google" },
  { name: "Design Thinking Professional", org: "IDEO" },
  { name: "Product Strategy", org: "Reforge" },
];

const tools = [
  { name: "Jira", icon: Kanban },
  { name: "Notion", icon: PenTool },
  { name: "Figma", icon: Search },
  { name: "SQL", icon: Database },
  { name: "Amplitude", icon: BarChart3 },
  { name: "GitHub", icon: GitBranch },
  { name: "Miro", icon: Lightbulb },
  { name: "UserTesting", icon: Users },
];

const Certifications = () => {
  const { ref, isVisible } = useScrollFadeIn();

  return (
    <section id="certifications" className="section-padding section-alt">
      <div
        ref={ref}
        className={`container mx-auto max-w-5xl transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
          Expertise & Growth
        </h2>

        {/* Certifications */}
        <div className="mb-14">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-6">Certifications</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {certifications.map((cert) => (
              <div key={cert.name} className="card-portfolio flex items-center gap-4">
                <div className="w-2 h-2 rounded-full bg-primary shrink-0" />
                <div>
                  <p className="font-semibold text-foreground">{cert.name}</p>
                  <p className="text-sm text-muted-foreground">{cert.org}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tools */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-6">Tools I Use</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-4 gap-4">
            {tools.map((tool) => (
              <div key={tool.name} className="card-portfolio flex flex-col items-center gap-3 py-6">
                <tool.icon size={28} className="text-primary" />
                <p className="text-sm font-medium text-foreground">{tool.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
