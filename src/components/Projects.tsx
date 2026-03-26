import { useScrollFadeIn } from "@/hooks/useScrollFadeIn";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "YouTube Premium Growth Strategy",
    summary: "Analyzed the gap between YouTube's massive user base and its Premium adoption. Studied user behavior, identified barriers to upgrade, and proposed product and experience improvements to drive meaningful growth.",
    tags: ["User Research & Questionnaire", "Persona Creation & Problem Definition", "Top 6 Solutions Objective", "Prioritization Using RICE Framework"],
    buttons: ["Case Study", "Presentation Summary", "Prototype"],
  },
  {
    title: "Meal Planning App",
    summary: "Designed a meal planning tool for busy users to organize their week's meals in a smarter, faster way. The prototype helps people plan based on time, dietary restrictions, and available ingredients.",
    tags: ["Define Target User & Problem", "Map Key User Flows", "Build Prototype (Lovable)", "Test & Refine"],
    buttons: ["Case Study", "Presentation Summary", "Prototype"],
  },
  {
    title: "Product Discovery: Zepto Pet Salon on Wheels",
    summary: "Evaluated a new growth opportunity for Zepto by exploring expansion into the pet care segment. Defined a strategy to drive user engagement, build brand recall, and increase repeat purchases.",
    tags: ["Market Research & Competitor Analysis", "User Interviews & Insights"],
    buttons: ["Case Study", "Presentation Summary"],
  },
  {
    title: "Ola Share Adoption Case Study",
    summary: "Studied why users avoid ride sharing despite cost advantages. Broke down the problem using Jobs To Be Done and first principles thinking to position Ola Share as the default choice.",
    tags: ["First Principles Thinking", "JTBD Framework", "Review User Behavior & Signals", "Propose Product Improvement"],
    buttons: ["Case Study", "Presentation Summary"],
  },
  {
    title: "AI Powered Personalised Learning Recommendation System",
    summary: "Designed system architecture to improve engagement by 25% and completion by 30%. Combined product thinking with scalable system design for learners, instructors, and admins.",
    tags: ["User Stories", "Functional Requirements", "Non-Functional Requirements", "Core System Design", "Trade-Off Analysis", "Assumptions & Future Planning"],
    buttons: ["Case Study", "Presentation Summary", "System Design"],
  },
  {
    title: "Driving Repeat Usage for VitaFit",
    summary: "Explored retention challenges and identified gaps in motivation. Designed two product features centered around community engagement and gamification to increase repeat usage.",
    tags: ["Product Requirements Document (PRD)", "Visualize Core Flows"],
    buttons: ["View PRD", "View Low-Fi Flows"],
  },
  {
    title: "Why iPod Won and Zune Failed",
    summary: "Explored one of the most iconic product battles to understand why iPod achieved strong PMF while Zune failed. Focused on user needs, ecosystem design, and strategic decisions.",
    tags: ["Customer Identification", "PMF Signal Scoring", "Strategic Memo to CPO", "PMF Verdict"],
    buttons: ["Case Study", "Presentation Summary"],
  },
  {
    title: "Enhancing Myntra Experience",
    summary: "Analyzed user pain points in Myntra and developed a product improvement backed by research. Translated insights into a working prototype to showcase a practical solution.",
    tags: ["Identify Problem Area", "Define Constraints", "Validate Problem", "Propose Feature", "User Stories", "Prototype"],
    buttons: ["Case Study", "Presentation Summary", "Prototype"],
  },
  {
    title: "Optimizing User Engagement for Zomato",
    summary: "Defined product direction through clear OKRs for CY2026, followed by funnel and cohort analysis to identify drop off points and provide actionable recommendations.",
    tags: ["Define OKRs for CY2026", "Funnel Analysis", "Cohort Analysis", "Final Deliverables"],
    buttons: ["Detailed Analysis", "Presentation Summary"],
  },
];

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
          {projects.map((project) => (
            <div
              key={project.title}
              className="card-portfolio flex flex-col justify-between bg-background"
            >
              <div>
                <h3 className="text-base font-bold text-foreground mb-2 leading-snug">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  {project.summary}
                </p>

                <div className="mb-5">
                  <p className="text-xs font-semibold text-foreground mb-2 uppercase tracking-wider">
                    Process
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-block text-[11px] font-medium px-2 py-0.5 rounded-full bg-primary/8 text-primary border border-primary/15"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-border">
                {project.buttons.map((btn) => (
                  <Button
                    key={btn}
                    variant="ghost"
                    size="sm"
                    className="text-xs h-7 px-2.5 text-primary hover:text-primary hover:bg-primary/5"
                  >
                    {btn}
                  </Button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
