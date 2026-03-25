import { useScrollFadeIn } from "@/hooks/useScrollFadeIn";
import {
  LayoutGrid, Figma, BarChart3, GitBranch, Users, Lightbulb, Kanban, PenTool
} from "lucide-react";

const certifications = [
  { name: "Certified Scrum Product Owner", org: "Scrum Alliance", icon: Kanban, color: "hsl(239 84% 67%)" },
  { name: "Google Analytics", org: "Google", icon: BarChart3, color: "hsl(142 71% 45%)" },
  { name: "Design Thinking", org: "IDEO", icon: Lightbulb, color: "hsl(38 92% 50%)" },
  { name: "Product Strategy", org: "Reforge", icon: LayoutGrid, color: "hsl(280 67% 55%)" },
];

const tools = [
  { name: "Jira", icon: Kanban, color: "hsl(212 80% 50%)" },
  { name: "Figma", icon: Figma, color: "hsl(330 80% 55%)" },
  { name: "Amplitude", icon: BarChart3, color: "hsl(260 60% 55%)" },
  { name: "GitHub", icon: GitBranch, color: "hsl(0 0% 20%)" },
  { name: "Miro", icon: PenTool, color: "hsl(45 90% 50%)" },
  { name: "UserTesting", icon: Users, color: "hsl(170 60% 45%)" },
];

const Certifications = () => {
  const { ref, isVisible } = useScrollFadeIn();

  return (
    <section id="certifications" className="section-padding">
      <div
        ref={ref}
        className={`container mx-auto max-w-5xl transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
          Certifications & Tools
        </h2>

        <div className="mb-14">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-6">Certifications</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {certifications.map((cert) => (
              <div key={cert.name} className="card-portfolio flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: `${cert.color}`, opacity: 0.12 }}>
                  <cert.icon size={20} style={{ color: cert.color }} />
                </div>
                <div>
                  <p className="font-semibold text-foreground">{cert.name}</p>
                  <p className="text-sm text-muted-foreground">{cert.org}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-6">Tools I Use Daily</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {tools.map((tool) => (
              <div key={tool.name} className="card-portfolio flex flex-col items-center gap-3 py-6">
                <tool.icon size={28} style={{ color: tool.color }} />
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
