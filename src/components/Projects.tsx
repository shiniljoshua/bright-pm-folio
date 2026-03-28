import { useState } from "react";
import { useScrollFadeIn } from "@/hooks/useScrollFadeIn";
import { ExternalLink, ChevronDown, ChevronUp } from "lucide-react";

const projects = [
  {
    brand: "YouTube",
    title: "YouTube Premium Growth Strategy",
    summary: "Analyzed the gap between YouTube's massive user base and its Premium adoption. Studied user behavior, identified barriers to upgrade, and proposed product and experience improvements to drive meaningful growth.",
    tags: ["User Research & Questionnaire", "Persona Creation & Problem Definition", "Top 6 Solutions Objective", "Prioritization Using RICE Framework"],
    buttons: [
      { label: "Detailed Analysis", url: "https://gamma.app/docs/YouTube-Premium-Growth-Strategy-dzhxa658sjlyyia" },
      { label: "Presentation Summary", url: "https://gamma.app/docs/YouTube-Premium-Growth-Strategy-hu2r7oygwno6rqa" },
    ],
  },
  {
    brand: "Cookify Me",
    title: "Meal Planning App",
    summary: "Designed a meal planning tool for busy users to organize their week's meals in a smarter, faster way. The prototype helps people plan based on time, dietary restrictions, and available ingredients.",
    tags: ["Define Target User & Problem", "Map Key User Flows", "Build Prototype (Lovable)", "Test & Refine"],
    buttons: [
      { label: "Detailed Analysis", url: "https://gamma.app/docs/Created-by-Shinil-Joshua-0kyu5aptexwwulq" },
      { label: "Presentation Summary", url: "https://gamma.app/docs/Cookify-Me-AI-Powered-Meal-Planning-App-lpgb3hhnsosgiib" },
      { label: "Prototype", url: "https://cookifyme.lovable.app/" },
    ],
  },
  {
    brand: "Zepto",
    title: "Product Discovery, Market & User Research : Pet Salon on Wheels",
    summary: "Evaluated a new growth opportunity for Zepto by exploring expansion into the pet care segment. Defined a strategy to drive user engagement, build brand recall, and increase repeat purchases.",
    tags: ["Market Research & Competitor Analysis", "User Interviews & Insights"],
    buttons: [
      { label: "Market Research & Competitor Analysis", url: "https://gamma.app/docs/Zepto-Pet-Salon-on-Wheels-Initiative-bdc1tucw6203h0a" },
      { label: "User Interviews & Behavioural Research", url: "https://gamma.app/docs/Zepto-Pet-Salon-on-Wheels-Initiative-1g8xehn8pf3cexs" },
    ],
  },
  {
    brand: "Ola",
    title: "Ola Share Adoption Case Study",
    summary: "Studied why users avoid ride sharing despite cost advantages. Broke down the problem using Jobs To Be Done and first principles thinking to position Ola Share as the default choice.",
    tags: ["First Principles Thinking", "JTBD Framework", "Review User Behavior & Signals", "Propose Product Improvement"],
    buttons: [
      { label: "Case Study", url: "https://gamma.app/docs/OLA-Share-Adoption-abjwi65aehjksjl" },
      { label: "Presentation Summary", url: "https://gamma.app/docs/OLA-Share-Adoption-32u823889ng8eav" },
    ],
  },
  {
    brand: "AI - LEARNING ENGINE",
    title: "AI Powered Personalised Learning Recommendation System",
    summary: "Designed system architecture to improve engagement by 25% and completion by 30%. Combined product thinking with scalable system design for learners, instructors, and admins.",
    tags: ["User Stories", "Functional Requirements", "Non-Functional Requirements", "Core System Design", "Trade-Off Analysis", "Assumptions & Future Planning"],
    buttons: [
      { label: "Detailed Analysis", url: "https://gamma.app/docs/AI-Powered-Personalised-Learning-Recommendation-System-d5h8dqgpq13dnsz" },
      { label: "Presentation Summary", url: "https://gamma.app/docs/Smart-Personalised-Learning-Recommendation-System-edf910zm5govihw" },
      { label: "System Design", url: "https://app.eraser.io/workspace/16g2zhCGVjCsOAAC6sr7" },
    ],
  },
  {
    brand: "VitaFit",
    title: "Driving Repeat Usage for VitaFit",
    summary: "Explored retention challenges and identified gaps in motivation. Designed two product features centered around community engagement and gamification to increase repeat usage.",
    tags: ["Product Requirements Document (PRD)", "Visualize Core Flows"],
    buttons: [
      { label: "View PRD", url: "https://gamma.app/docs/Driving-Repeat-Usage-for-VitaFit--tuslizkcvduj6fy" },
      { label: "View Lo-fi Flows", url: "https://player-book-59160978.figma.site/" },
    ],
  },
  {
    brand: "Apple vs Microsoft",
    title: "Why iPod Won and Zune Failed",
    summary: "Explored one of the most iconic product battles to understand why iPod achieved strong PMF while Zune failed. Focused on user needs, ecosystem design, and strategic decisions.",
    tags: ["Customer Identification", "PMF Signal Scoring", "Strategic Memo to CPO", "PMF Verdict"],
    buttons: [
      { label: "Case Study", url: "https://gamma.app/docs/Microsoft-Zune-vs-Apple-iPod-6w5tc6e97xha9bu" },
      { label: "Presentation Summary", url: "https://gamma.app/docs/Microsoft-Zune-vs-Apple-iPod-xteki5nrc8pzf65" },
    ],
  },
  {
    brand: "Myntra",
    title: "Enhancing Myntra Experience",
    summary: "Analyzed user pain points in Myntra and developed a product improvement backed by research. Translated insights into a working prototype to showcase a practical solution.",
    tags: ["Identify Problem Area", "Define Constraints", "Validate Problem", "Propose Feature", "User Stories", "Prototype"],
    buttons: [
      { label: "Detailed Analysis", url: "https://gamma.app/docs/Product-Improvement-Challenge-dvdsgo00159fkqu" },
      { label: "Prototype", url: "https://myntra-truecolor-ai-magic.lovable.app/" },
    ],
  },
  {
    brand: "Zomato",
    title: "Optimizing User Engagement for Zomato",
    summary: "Defined product direction through clear OKRs for CY2026, followed by funnel and cohort analysis to identify drop off points and provide actionable recommendations.",
    tags: ["Define OKRs for CY2026", "Funnel Analysis", "Cohort Analysis", "Final Deliverables"],
    buttons: [
      { label: "Detailed Analysis", url: "" },
      { label: "Presentation Summary", url: "" },
    ],
  },
];

const Projects = () => {
  const { ref, isVisible } = useScrollFadeIn();
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <section id="projects" className="section-padding relative gradient-mesh-section">
      <div
        ref={ref}
        className={`container mx-auto max-w-6xl transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
      >
        <div className="inline-flex items-center gap-2 mb-3 justify-center w-full">
          <span className="w-8 h-px bg-primary/40" />
          <p className="text-primary font-semibold tracking-widest uppercase text-xs">
            Portfolio
          </p>
          <span className="w-8 h-px bg-primary/40" />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-center">
          Project Gallery
        </h2>
        <p className="text-muted-foreground text-center mb-16 max-w-lg mx-auto">
          A showcase of solutions crafted through research, strategy, and execution.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`self-start rounded-2xl overflow-hidden flex flex-col border border-border/80 bg-background/60 backdrop-blur-sm transition-all duration-500 ease-in-out hover:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08)] hover:-translate-y-1 hover:border-primary/10 ${isVisible ? `animate-stagger-${Math.min(index + 1, 9)}` : "opacity-0"}`}
            >
              {/* Brand title card header */}
              <div className="px-5 py-5 border-b border-border/60 flex items-center justify-center min-h-[60px] bg-muted/20">
                <h3 className="text-sm font-bold text-foreground text-center tracking-widest uppercase">
                  {project.brand}
                </h3>
              </div>

              {/* Subtitle */}
              <div className="px-5 pt-4 pb-1">
                <p className="text-xs font-semibold text-primary tracking-wide">
                  {project.title}
                </p>
              </div>

              {/* Summary */}
              <div className="px-5 pt-2 pb-3 flex-1">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {project.summary}
                </p>
              </div>

              {/* Toggle button */}
              <div className="px-5 pb-3">
                <button
                  onClick={() => setExpandedIndex(prev => prev === index ? null : index)}
                  className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-all duration-500 ease-in-out group"
                >
                  {expandedIndex === index ? "Hide Details" : "View Details"}
                  <span className="transition-transform duration-300 ease-in-out">
                    {expandedIndex === index ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  </span>
                </button>
              </div>

              {/* Expandable: Process + Buttons */}
              {expandedIndex === index && (
                <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                  <div className="px-5 pb-3">
                    <p className="text-[10px] font-semibold text-muted-foreground/50 mb-3 uppercase tracking-[0.15em]">
                      Process
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-block text-[10px] font-medium px-2.5 py-1 rounded-full uppercase tracking-wide bg-primary/[0.05] text-primary/70 border border-primary/10"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-1 px-5 pb-4 pt-2 border-t border-border/60">
                    {project.buttons.map((btn) => (
                      btn.url ? (
                        <a
                          key={btn.label}
                          href={btn.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-underline text-xs py-1"
                        >
                          <ExternalLink size={11} className="shrink-0" />
                          {btn.label}
                        </a>
                      ) : (
                        <span
                          key={btn.label}
                          className="inline-flex items-center gap-1 text-xs py-1 text-muted-foreground/40 cursor-default"
                        >
                          <ExternalLink size={11} className="shrink-0" />
                          {btn.label}
                        </span>
                      )
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
