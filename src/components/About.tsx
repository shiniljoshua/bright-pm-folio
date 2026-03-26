import { useScrollFadeIn } from "@/hooks/useScrollFadeIn";
import profilePhoto from "@/assets/profile-photo.png";

const About = () => {
  const { ref, isVisible } = useScrollFadeIn();

  return (
    <section id="about" className="section-padding section-alt">
      <div
        ref={ref}
        className={`container mx-auto max-w-5xl transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
      >
        {/* Section header with accent */}
        <div className="mb-12">
          <p className="text-primary font-semibold tracking-wide uppercase text-sm mb-2">
            Get to know me
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            My Story
          </h2>
          <div className="mt-3 h-1 w-12 rounded-full bg-primary/30" />
        </div>

        <div className="flex flex-col md:flex-row gap-10 md:gap-14 items-stretch">
          {/* Photo Column */}
          <div className="flex-shrink-0 md:w-72">
            <div className="h-full rounded-2xl overflow-hidden border-2 border-border/60 shadow-xl relative group">
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/10 to-transparent z-10 pointer-events-none" />
              <img
                src={profilePhoto}
                alt="Professional portrait"
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          </div>

          {/* Text Column */}
          <div className="space-y-5 text-muted-foreground text-lg leading-relaxed">
            <p className="text-foreground font-semibold text-xl">
              I'm a problem solver who likes working at the intersection of users and systems.
            </p>
            <p>
              I started with a B.Tech in Computer Science from Government Engineering College, Thrissur, and spent the first few years in production support and incident management. Managing live systems taught me one simple thing — <span className="text-foreground font-medium">when something breaks, it directly impacts the user.</span> That's where I learned to think in terms of impact, priorities, and root causes.
            </p>
            <p>
              Over time, this shifted how I looked at problems. I moved from fixing issues to understanding <span className="text-foreground font-medium">why</span> they happen and how to prevent them. That naturally led me into Product Management.
            </p>
            <p>
              Today, I focus on understanding users, breaking down problems, and making clear, data-driven decisions. My goal is simple — <span className="text-primary font-medium">build products that are reliable, useful, and actually solve real problems.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
