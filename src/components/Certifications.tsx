import { useState } from "react";
import { useScrollFadeIn } from "@/hooks/useScrollFadeIn";
import {
  Kanban, PenTool, Lightbulb, Database, BarChart3, Heart,
  Activity, Zap, Eraser, Workflow, Bot, Wrench,
  Layout, Cloud, ClipboardList, Layers, CheckSquare, ListTodo,
  Rocket, Code, MousePointer, Globe, ChevronDown, ChevronUp, type LucideIcon
} from "lucide-react";

const certifications = [
  { name: "AI First Product Management Certification", org: "Airtribe" },
  { name: "Certified Scrum Product Owner (CSPO)", org: "Scrum Alliance" },
  { name: "Google Analytics Certification", org: "Google" },
  { name: "Digital & Performance Strategist Certification", org: "CDA" },
];

const tools: { name: string; icon: LucideIcon }[] = [
  { name: "Jira", icon: Kanban },
  { name: "Lovable", icon: Heart },
  { name: "Mixpanel", icon: Activity },
  { name: "Cursor", icon: MousePointer },
  { name: "n8n", icon: Workflow },
  { name: "Trello", icon: CheckSquare },
  { name: "Figma", icon: PenTool },
  { name: "Notion", icon: Layout },
  { name: "Miro", icon: Lightbulb },
  { name: "SQL", icon: Database },
  { name: "Google Analytics", icon: BarChart3 },
  { name: "Bolt", icon: Zap },
  { name: "Eraser", icon: Eraser },
  { name: "Claude", icon: Bot },
  { name: "Make", icon: Wrench },
  { name: "FigJam", icon: Layers },
  { name: "Whimsical", icon: Cloud },
  { name: "Productboard", icon: ClipboardList },
  { name: "Confluence", icon: ListTodo },
  { name: "Asana", icon: ListTodo },
  { name: "Emergent", icon: Rocket },
  { name: "Replit", icon: Code },
  { name: "Google Antigravity", icon: Globe },
  { name: "Visily", icon: Layout },
];

const VISIBLE_COUNT = 6;

const Certifications = () => {
  const { ref, isVisible } = useScrollFadeIn();
  const [showAll, setShowAll] = useState(false);

  const visibleTools = showAll ? tools : tools.slice(0, VISIBLE_COUNT);

  return (
    <section id="skills" className="section-padding relative" style={{ background: 'hsl(210 40% 98.5%)' }}>
      <div
        ref={ref}
        className={`container mx-auto max-w-5xl transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
      >
        <div className="inline-flex items-center gap-2 mb-3 justify-center w-full">
          <span className="w-8 h-px bg-primary/40" />
          <p className="text-primary font-semibold tracking-widest uppercase text-xs">
            Expertise
          </p>
          <span className="w-8 h-px bg-primary/40" />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-14 text-center">
          Certifications & Tools
        </h2>

        {/* Certifications */}
        <div className="mb-16">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground/50 mb-6">Certifications</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {certifications.map((cert) => (
              <div key={cert.name} className="card-portfolio flex items-center gap-4 group">
                <div className="w-2 h-2 rounded-full bg-primary/60 shrink-0 group-hover:bg-primary group-hover:shadow-[0_0_8px_2px_hsl(var(--primary)/0.3)] transition-all duration-500 ease-in-out" />
                <div>
                  <p className="font-semibold text-foreground">{cert.name}</p>
                  <p className="text-sm text-muted-foreground">{cert.org}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Product Tools */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground/50 mb-6">Product Tools</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {visibleTools.map((tool) => (
              <div key={tool.name} className="card-portfolio flex flex-col items-center gap-3 py-6 group cursor-default">
                <div className="w-10 h-10 rounded-xl bg-primary/[0.06] flex items-center justify-center group-hover:bg-primary/[0.1] transition-all duration-500 ease-in-out">
                  <tool.icon size={18} className="text-muted-foreground group-hover:text-primary transition-colors duration-500 ease-in-out" />
                </div>
                <p className="text-sm font-medium text-foreground">{tool.name}</p>
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-8">
            <button
              onClick={() => setShowAll(!showAll)}
              className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-all duration-500 ease-in-out group"
            >
              {showAll ? "Show Less" : `Show All ${tools.length} Tools`}
              <span className="transition-transform duration-300 ease-in-out">
                {showAll ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
