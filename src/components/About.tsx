import { useScrollFadeIn } from "@/hooks/useScrollFadeIn";
import { Quote } from "lucide-react";

const About = () => {
  const { ref, isVisible } = useScrollFadeIn();

  return (
    <section id="about" className="section-padding section-alt">
      <div
        ref={ref}
        className={`container mx-auto max-w-3xl transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
      >
        {/* Quote */}
        <div className="mb-16 text-center">
          <Quote size={32} className="text-primary/30 mx-auto mb-4" />
          <blockquote className="text-2xl md:text-3xl font-bold text-foreground leading-snug italic">
            "Ideas are easy. Execution is everything."
          </blockquote>
          <p className="text-muted-foreground mt-3 text-sm font-medium">— John Doerr</p>
        </div>

        {/* My Story */}
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
          My Story
        </h2>
        <div className="space-y-5 text-muted-foreground text-lg leading-relaxed">
          <p>
            I'm a problem-solver at heart, transitioning into Product Management
            with a deep curiosity for how people interact with technology. My
            mindset is shaped by the belief that great products emerge from
            relentless customer empathy, data-driven decisions, and disciplined
            execution.
          </p>
          <p>
            I approach every challenge with a first-principles mindset — breaking
            down complex problems into clear, prioritized roadmaps. Whether it's
            mapping user journeys, running discovery interviews, or aligning
            stakeholders around a shared vision, I thrive in the space where
            strategy meets action.
          </p>
          <p>
            When I'm not deep in product thinking, I'm exploring prototyping
            tools, writing about product craft, and learning from the best in the
            field.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
