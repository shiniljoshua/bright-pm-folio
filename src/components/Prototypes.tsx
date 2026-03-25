import { useScrollFadeIn } from "@/hooks/useScrollFadeIn";
import { ExternalLink, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";

const prototypes = [
  {
    title: "FinFlow Onboarding Redesign",
    description: "Interactive prototype exploring a streamlined onboarding flow for new fintech users. Focused on reducing drop-off through progressive disclosure.",
    focus: "User Onboarding · UX Flow",
    link: "https://figma.com",
  },
  {
    title: "ShopEase Checkout Flow",
    description: "A/B variant prototypes for a simplified 2-step checkout experience. Tested with real users to validate conversion improvements.",
    focus: "Conversion · A/B Testing",
    link: "https://figma.com",
  },
];

const Prototypes = () => {
  const { ref, isVisible } = useScrollFadeIn();

  return (
    <section id="prototypes" className="section-padding">
      <div
        ref={ref}
        className={`container mx-auto max-w-4xl transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-center">
          Prototypes & UX Flows
        </h2>
        <p className="text-muted-foreground text-center mb-12 max-w-lg mx-auto">
          Interactive prototypes showcasing design thinking and user experience exploration.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {prototypes.map((proto) => (
            <div key={proto.title} className="card-portfolio flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                  <Layers size={22} className="text-primary" />
                </div>
                <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-2">{proto.focus}</p>
                <h3 className="text-lg font-bold text-foreground mb-2">{proto.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">{proto.description}</p>
              </div>
              <Button variant="hero-outline" size="default" asChild>
                <a href={proto.link} target="_blank" rel="noopener noreferrer">
                  Launch Prototype <ExternalLink size={16} className="ml-1" />
                </a>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Prototypes;
