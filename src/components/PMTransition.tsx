import { useScrollFadeIn } from "@/hooks/useScrollFadeIn";
import panelFirefighter from "@/assets/panel-firefighter.jpg";
import panelAnalyst from "@/assets/panel-analyst.jpg";
import panelBuilder from "@/assets/panel-builder.jpg";

const panels = [
  {
    image: panelFirefighter,
    label: "The Past",
    title: "The Firefighter",
    caption:
      "Managed live incidents, fixing critical breaks under pressure.",
  },
  {
    image: panelAnalyst,
    label: "The Transition",
    title: "The Analyst",
    caption:
      "Analyzed 'Why' things break to prevent future failure and protect the user experience.",
  },
  {
    image: panelBuilder,
    label: "The Future",
    title: "The Builder",
    caption:
      "Now channeling that same user empathy and analytical rigor to prioritize features that drive impact and build value.",
  },
];

const PMTransition = () => {
  const { ref, isVisible } = useScrollFadeIn();

  return (
    <section className="section-padding relative overflow-hidden" style={{ background: 'hsl(210 40% 98.5%)' }}>
      {/* Decorative line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent via-border to-transparent" />

      <div
        ref={ref}
        className={`container mx-auto max-w-5xl transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
      >
        <div className="inline-flex items-center gap-2 mb-3 justify-center w-full">
          <span className="w-8 h-px bg-primary/40" />
          <p className="text-primary font-semibold tracking-widest uppercase text-xs">
            The Journey
          </p>
          <span className="w-8 h-px bg-primary/40" />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-center">
          My PM Transition
        </h2>
        <p className="text-muted-foreground text-center mb-16 max-w-2xl mx-auto">
          From firefighting production incidents to building products users love.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 relative">
          {/* Timeline connector line (desktop only) */}
          <div className="hidden md:block absolute top-[3.5rem] left-[16.67%] right-[16.67%] h-px shimmer-line" />

          {panels.map((panel, i) => (
            <div key={panel.title} className="flex flex-col items-center text-center group">
              {/* Step indicator */}
              <div className="flex items-center gap-2 mb-5 relative z-10">
                <span className="w-8 h-8 rounded-full border-2 border-foreground/80 text-foreground text-xs font-bold flex items-center justify-center bg-background shadow-sm group-hover:border-primary group-hover:text-primary transition-all duration-500 ease-in-out">
                  {i + 1}
                </span>
                <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  {panel.label}
                </span>
              </div>

              {/* Image */}
              <div className="w-full aspect-square rounded-2xl overflow-hidden border border-border mb-6 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.06)] group-hover:shadow-[0_12px_50px_-12px_rgba(0,0,0,0.1)] transition-all duration-700 ease-in-out">
                <img
                  src={panel.image}
                  alt={panel.title}
                  loading="lazy"
                  width={640}
                  height={512}
                  className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-[1.03]"
                />
              </div>

              <h3 className="text-lg font-bold text-foreground mb-2">{panel.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{panel.caption}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PMTransition;
