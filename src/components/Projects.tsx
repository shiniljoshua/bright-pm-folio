import { useState } from "react";
import { useScrollFadeIn } from "@/hooks/useScrollFadeIn";
import { ExternalLink, ChevronDown, ChevronUp } from "lucide-react";

const projects = [
  {
    brand: "Suno AI",
    title: "Creator Retention & India Monetization Strategy",
    summary: "A full-stack PM case study on fixing Suno AI's India retention crisis using 371 data points, proposing two product initiatives targeting 45% Month-2 retention, 12% conversion, and ₹54.3Cr ARR.",
    tags: ["User Research", "Product Strategy", "Prototyping", "GTM & Metrics"],
    buttons: [
      { label: "Detailed Analysis", url: "" },
      { label: "Presentation Summary", url: "" },
      { label: "Prototype", url: "" },
    ],
    accent: "from-orange-500/10 to-amber-600/5",
    accentBorder: "group-hover:border-orange-500/20",
    dotColor: "bg-orange-500",
  },
  {
    brand: "YouTube",
    title: "YouTube Premium Growth Strategy",
    summary: "Analyzed the gap between YouTube's massive user base and its Premium adoption. Studied user behavior, identified barriers to upgrade, and proposed product and experience improvements to drive meaningful growth.",
    tags: ["User Research & Questionnaire", "Persona Creation & Problem Definition", "Top 6 Solutions Objective", "Prioritization Using RICE Framework"],
    buttons: [
      { label: "Detailed Analysis", url: "https://gamma.app/docs/YouTube-Premium-Growth-Strategy-dzhxa658sjlyyia" },
      { label: "Presentation Summary", url: "https://gamma.app/docs/YouTube-Premium-Growth-Strategy-hu2r7oygwno6rqa" },
    ],
    accent: "from-red-500/10 to-red-600/5",
    accentBorder: "group-hover:border-red-500/20",
    dotColor: "bg-red-500",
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
    accent: "from-emerald-500/10 to-emerald-600/5",
    accentBorder: "group-hover:border-emerald-500/20",
    dotColor: "bg-emerald-500",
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
    accent: "from-violet-500/10 to-violet-600/5",
    accentBorder: "group-hover:border-violet-500/20",
    dotColor: "bg-violet-500",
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
    accent: "from-amber-500/10 to-amber-600/5",
    accentBorder: "group-hover:border-amber-500/20",
    dotColor: "bg-amber-500",
  },
  {
    brand: "AI - Learning Engine",
    title: "AI Powered Personalised Learning Recommendation System",
    summary: "Designed an AI personalised learning recommendation system to boost engagement by 25%, completion by 30%, and satisfaction by 20% through scalable system design.",
    tags: ["User Stories", "Functional Requirements", "Non-Functional Requirements", "Core System Design", "Trade-Off Analysis", "Assumptions & Future Planning"],
    buttons: [
      { label: "Detailed Analysis", url: "https://gamma.app/docs/AI-Powered-Personalised-Learning-Recommendation-System-d5h8dqgpq13dnsz" },
      { label: "Presentation Summary", url: "https://gamma.app/docs/Smart-Personalised-Learning-Recommendation-System-edf910zm5govihw" },
      { label: "System Design", url: "https://app.eraser.io/workspace/16g2zhCGVjCsOAAC6sr7" },
    ],
    accent: "from-cyan-500/10 to-cyan-600/5",
    accentBorder: "group-hover:border-cyan-500/20",
    dotColor: "bg-cyan-500",
  },
  {
    brand: "VitaFit",
    title: "Driving Repeat Usage for VitaFit",
    summary: "Designed product features for VitaFit, a fitness platform, to improve motivation and retention through community driven and gamified experiences that boost repeat usage.",
    tags: ["Product Requirements Document (PRD)", "Visualize Core Flows"],
    buttons: [
      { label: "View PRD", url: "https://gamma.app/docs/Driving-Repeat-Usage-for-VitaFit--tuslizkcvduj6fy" },
      { label: "View Lo-fi Flows", url: "https://player-book-59160978.figma.site/" },
    ],
    accent: "from-rose-500/10 to-rose-600/5",
    accentBorder: "group-hover:border-rose-500/20",
    dotColor: "bg-rose-500",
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
    accent: "from-slate-500/10 to-slate-600/5",
    accentBorder: "group-hover:border-slate-500/20",
    dotColor: "bg-slate-500",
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
    accent: "from-pink-500/10 to-pink-600/5",
    accentBorder: "group-hover:border-pink-500/20",
    dotColor: "bg-pink-500",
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
    accent: "from-red-600/10 to-orange-500/5",
    accentBorder: "group-hover:border-red-600/20",
    dotColor: "bg-red-600",
  },
];

const Projects = () => {
  const { ref, isVisible } = useScrollFadeIn();
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <section id="projects" className="section-padding relative overflow-hidden">
      {/* Premium background pattern */}
      <div className="absolute inset-0 opacity-[0.015]" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, hsl(var(--foreground)) 1px, transparent 0)`,
        backgroundSize: '32px 32px',
      }} />
      <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-primary/[0.03] blur-[120px] -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-accent/[0.03] blur-[100px] translate-x-1/3 translate-y-1/3" />

      <div
        ref={ref}
        className={`container mx-auto max-w-6xl relative z-10 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`group self-start rounded-2xl overflow-hidden flex flex-col border border-border/60 bg-background/80 backdrop-blur-md transition-all duration-500 ease-in-out hover:shadow-[0_24px_80px_-16px_rgba(0,0,0,0.1)] hover:-translate-y-2 ${project.accentBorder} ${isVisible ? `animate-stagger-${Math.min(index + 1, 9)}` : "opacity-0"}`}
            >
              {/* Accent gradient stripe at top */}
              <div className={`h-1 w-full bg-gradient-to-r ${project.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

              {/* Brand title card header */}
              <div className="px-6 py-5 border-b border-border/40 min-h-[60px] bg-muted/10">
                <h3 className="text-sm font-bold text-foreground tracking-wide">
                  {project.brand}
                </h3>
              </div>

              {/* Subtitle */}
              <div className="px-6 pt-4 pb-1">
                <p className="text-xs font-semibold text-primary/80 tracking-wide leading-relaxed">
                  {project.title}
                </p>
              </div>

              {/* Summary */}
              <div className="px-6 pt-2 pb-4 flex-1">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {project.summary}
                </p>
              </div>

              {/* Toggle button */}
              <div className="px-6 pb-4">
                <button
                  onClick={() => setExpandedIndex(prev => prev === index ? null : index)}
                  className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground/70 hover:text-foreground transition-all duration-500 ease-in-out group/btn"
                >
                  <span className="relative">
                    {expandedIndex === index ? "Hide Details" : "View Details"}
                    <span className="absolute bottom-0 left-0 w-0 h-px bg-foreground group-hover/btn:w-full transition-all duration-300" />
                  </span>
                  <span className="transition-transform duration-300 ease-in-out">
                    {expandedIndex === index ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  </span>
                </button>
              </div>

              {/* Expandable: Process + Buttons */}
              {expandedIndex === index && (
                <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                  <div className="px-6 pb-4">
                    <p className="text-[10px] font-semibold text-muted-foreground/50 mb-3 uppercase tracking-[0.15em]">
                      Process
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-block text-[9px] font-medium px-2 py-0.5 rounded-full tracking-wide bg-primary/[0.05] text-primary/70 border border-primary/10"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5 px-6 pb-5 pt-3 border-t border-border/40">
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
