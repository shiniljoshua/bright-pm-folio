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
    <section className="section-padding section-alt">
      <div
        ref={ref}
        className={`container mx-auto max-w-5xl transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-center">
          My PM Transition
        </h2>
        <p className="text-muted-foreground text-center mb-16 max-w-2xl mx-auto">
          From firefighting production incidents to building products users love.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {panels.map((panel, i) => (
            <div key={panel.title} className="flex flex-col items-center text-center">
              {/* Step indicator */}
              <div className="flex items-center gap-2 mb-5">
                <span className="w-7 h-7 rounded-full border border-foreground text-foreground text-xs font-bold flex items-center justify-center">
                  {i + 1}
                </span>
                <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  {panel.label}
                </span>
              </div>

              {/* Image */}
              <div className="w-full aspect-square rounded-xl overflow-hidden border border-border mb-6">
                <img
                  src={panel.image}
                  alt={panel.title}
                  loading="lazy"
                  width={640}
                  height={512}
                  className="w-full h-full object-cover"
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
