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
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-10">
          About Me
        </h2>
        <div className="flex flex-col md:flex-row gap-10 md:gap-14 items-center md:items-start">
          {/* Photo Column */}
          <div className="flex-shrink-0">
            <div className="w-48 h-48 md:w-56 md:h-56 rounded-full border-4 border-primary/20 overflow-hidden shadow-lg">
              <img
                src={profilePhoto}
                alt="Professional portrait"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          {/* Text Column */}
          <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
            <p>
              I'm a problem solver who likes working at the intersection of users and systems.
            </p>
            <p>
              I started with a B.Tech in Computer Science from Government Engineering College, Thrissur, and spent the first few years in production support and incident management. Managing live systems taught me one simple thing. When something breaks, it directly impacts the user. That's where I learned to think in terms of impact, priorities, and root causes.
            </p>
            <p>
              Over time, this shifted how I looked at problems. I moved from fixing issues to understanding why they happen and how to prevent them. That naturally led me into Product Management.
            </p>
            <p>
              Today, I focus on understanding users, breaking down problems, and making clear, data driven decisions. My goal is simple. Build products that are reliable, useful, and actually solve real problems.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
