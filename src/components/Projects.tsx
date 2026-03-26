import { useScrollFadeIn } from "@/hooks/useScrollFadeIn";
import { Button } from "@/components/ui/button";
import { ExternalLink, UtensilsCrossed, BrainCircuit, Dumbbell } from "lucide-react";

const projects = [
  {
    title: "YouTube Premium Growth Strategy",
    summary: "Analyzed the gap between YouTube's massive user base and its Premium adoption. Studied user behavior, identified barriers to upgrade, and proposed product and experience improvements to drive meaningful growth.",
    tags: ["User Research & Questionnaire", "Persona Creation & Problem Definition", "Top 6 Solutions Objective", "Prioritization Using RICE Framework"],
    buttons: ["Case Study", "Presentation Summary", "Prototype"],
    logo: "https://logo.clearbit.com/youtube.com",
    brandName: "YouTube",
  },
  {
    title: "Meal Planning App",
    summary: "Designed a meal planning tool for busy users to organize their week's meals in a smarter, faster way. The prototype helps people plan based on time, dietary restrictions, and available ingredients.",
    tags: ["Define Target User & Problem", "Map Key User Flows", "Build Prototype (Lovable)", "Test & Refine"],
    buttons: ["Case Study", "Presentation Summary", "Prototype"],
    icon: "utensils" as const,
    brandName: "Meal Planner",
  },
  {
    title: "Product Discovery: Zepto Pet Salon on Wheels",
    summary: "Evaluated a new growth opportunity for Zepto by exploring expansion into the pet care segment. Defined a strategy to drive user engagement, build brand recall, and increase repeat purchases.",
    tags: ["Market Research & Competitor Analysis", "User Interviews & Insights"],
    buttons: ["Case Study", "Presentation Summary"],
    logo: "https://logo.clearbit.com/zeptonow.com",
    brandName: "Zepto",
  },
  {
    title: "Ola Share Adoption Case Study",
    summary: "Studied why users avoid ride sharing despite cost advantages. Broke down the problem using Jobs To Be Done and first principles thinking to position Ola Share as the default choice.",
    tags: ["First Principles Thinking", "JTBD Framework", "Review User Behavior & Signals", "Propose Product Improvement"],
    buttons: ["Case Study", "Presentation Summary"],
    logo: "https://logo.clearbit.com/olacabs.com",
    brandName: "Ola",
  },
  {
    title: "AI Powered Personalised Learning Recommendation System",
    summary: "Designed system architecture to improve engagement by 25% and completion by 30%. Combined product thinking with scalable system design for learners, instructors, and admins.",
    tags: ["User Stories", "Functional Requirements", "Non-Functional Requirements", "Core System Design", "Trade-Off Analysis", "Assumptions & Future Planning"],
    buttons: ["Case Study", "Presentation Summary", "System Design"],
    icon: "brain" as const,
    brandName: "AI Learning",
  },
  {
    title: "Driving Repeat Usage for VitaFit",
    summary: "Explored retention challenges and identified gaps in motivation. Designed two product features centered around community engagement and gamification to increase repeat usage.",
    tags: ["Product Requirements Document (PRD)", "Visualize Core Flows"],
    buttons: ["View PRD", "View Low-Fi Flows"],
    icon: "dumbbell" as const,
    brandName: "VitaFit",
  },
  {
    title: "Why iPod Won and Zune Failed",
    summary: "Explored one of the most iconic product battles to understand why iPod achieved strong PMF while Zune failed. Focused on user needs, ecosystem design, and strategic decisions.",
    tags: ["Customer Identification", "PMF Signal Scoring", "Strategic Memo to CPO", "PMF Verdict"],
    buttons: ["Case Study", "Presentation Summary"],
    logo: "https://logo.clearbit.com/apple.com",
    secondLogo: "https://logo.clearbit.com/microsoft.com",
    brandName: "Apple vs Microsoft",
  },
  {
    title: "Enhancing Myntra Experience",
    summary: "Analyzed user pain points in Myntra and developed a product improvement backed by research. Translated insights into a working prototype to showcase a practical solution.",
    tags: ["Identify Problem Area", "Define Constraints", "Validate Problem", "Propose Feature", "User Stories", "Prototype"],
    buttons: ["Case Study", "Presentation Summary", "Prototype"],
    logo: "https://logo.clearbit.com/myntra.com",
    brandName: "Myntra",
  },
  {
    title: "Optimizing User Engagement for Zomato",
    summary: "Defined product direction through clear OKRs for CY2026, followed by funnel and cohort analysis to identify drop off points and provide actionable recommendations.",
    tags: ["Define OKRs for CY2026", "Funnel Analysis", "Cohort Analysis", "Final Deliverables"],
    buttons: ["Detailed Analysis", "Presentation Summary"],
    logo: "https://logo.clearbit.com/zomato.com",
    brandName: "Zomato",
  },
];

const iconMap = {
  utensils: UtensilsCrossed,
  brain: BrainCircuit,
  dumbbell: Dumbbell,
};

const Projects = () => {
  const { ref, isVisible } = useScrollFadeIn();

  return (
    <section id="projects" className="section-padding section-alt">
      <div
        ref={ref}
        className={`container mx-auto max-w-6xl transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-center">
          Project Gallery
        </h2>
        <p className="text-muted-foreground text-center mb-12 max-w-lg mx-auto">
          A selection of products I've shaped — from discovery through delivery.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => {
            const IconComp = project.icon ? iconMap[project.icon] : null;

            return (
              <div
                key={project.title}
                className="rounded-xl overflow-hidden flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-1 shadow-md border border-primary/15"
                style={{
                  background: "linear-gradient(145deg, rgba(255,255,255,0.95), rgba(255,255,255,0.75))",
                  backdropFilter: "blur(20px)",
                }}
              >
                {/* Header with brand */}
                <div
                  className="px-5 py-4 relative overflow-hidden"
                  style={{
                    background: "linear-gradient(135deg, hsl(199 55% 45%), hsl(199 55% 38%))",
                  }}
                >
                  <div
                    className="absolute inset-0 opacity-25"
                    style={{
                      background: "linear-gradient(135deg, rgba(255,255,255,0.5) 0%, transparent 50%, rgba(255,255,255,0.15) 100%)",
                    }}
                  />
                  <div
                    className="absolute top-0 left-0 right-0 h-1/2 opacity-20"
                    style={{
                      background: "linear-gradient(to bottom, rgba(255,255,255,0.8), transparent)",
                    }}
                  />

                  <div className="relative z-10 flex items-center gap-3">
                    {/* Brand logo/icon */}
                    <div className="shrink-0 w-10 h-10 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-sm border border-white/30 overflow-hidden">
                      {project.logo && !project.secondLogo && (
                        <img
                          src={project.logo}
                          alt={project.brandName}
                          className="w-6 h-6 object-contain"
                          loading="lazy"
                        />
                      )}
                      {project.logo && project.secondLogo && (
                        <div className="flex items-center gap-0.5">
                          <img src={project.logo} alt="Apple" className="w-4 h-4 object-contain" loading="lazy" />
                          <span className="text-white/80 text-[8px] font-bold">vs</span>
                          <img src={project.secondLogo} alt="Microsoft" className="w-4 h-4 object-contain" loading="lazy" />
                        </div>
                      )}
                      {IconComp && <IconComp size={20} className="text-white" />}
                    </div>

                    <h3 className="text-sm font-bold text-white leading-snug drop-shadow-sm">
                      {project.title}
                    </h3>
                  </div>
                </div>

                {/* Body */}
                <div className="px-5 pt-4 pb-2 flex-1 flex flex-col">
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                    {project.summary}
                  </p>

                  <div className="mb-4">
                    <p className="text-[10px] font-semibold text-muted-foreground mb-2 uppercase tracking-widest">
                      Process
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-block text-[11px] font-medium px-2 py-0.5 rounded-full border bg-primary/8 text-primary border-primary/20"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="flex flex-wrap gap-1.5 px-5 pb-4 pt-2 border-t border-border/30">
                  {project.buttons.map((btn) => (
                    <Button
                      key={btn}
                      variant="ghost"
                      size="sm"
                      className="text-xs h-7 px-2.5 text-primary hover:text-primary hover:bg-primary/10 gap-1"
                    >
                      <ExternalLink size={11} />
                      {btn}
                    </Button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
