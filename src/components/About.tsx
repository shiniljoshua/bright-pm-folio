import { useScrollFadeIn } from "@/hooks/useScrollFadeIn";

const About = () => {
  const { ref, isVisible } = useScrollFadeIn();

  return (
    <section id="about" className="section-padding section-alt">
      <div
        ref={ref}
        className={`container mx-auto max-w-3xl transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
          About Me
        </h2>
        <div className="space-y-5 text-muted-foreground text-lg leading-relaxed">
          <p>
            I'm a product manager passionate about the intersection of business strategy, design thinking, and technology. Over six years, I've led cross-functional teams to deliver products used by millions—spanning fintech, SaaS, and e-commerce.
          </p>
          <p>
            My approach is rooted in deep customer empathy, data-driven prioritization, and rapid iteration. I thrive in ambiguous environments and enjoy breaking down complex product challenges into clear, actionable roadmaps.
          </p>
          <p>
            When I'm not shipping features, I'm mentoring aspiring PMs, writing about product craft, or exploring new prototyping tools.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
