import { useScrollFadeIn } from "@/hooks/useScrollFadeIn";
import profilePhotoAsset from "@/assets/profile-photo.png.asset.json";

const About = () => {
  const { ref, isVisible } = useScrollFadeIn();

  return (
    <section id="about" className="section-padding relative gradient-mesh-section">
      <div
        ref={ref}
        className={`container mx-auto max-w-5xl transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
      >
        {/* Section header */}
        <div className="mb-14">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-8 h-px bg-primary/40" />
            <p className="text-primary font-semibold tracking-widest uppercase text-xs">
              Get to know me
            </p>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            My Story
          </h2>
        </div>

        <div className="flex flex-col md:flex-row gap-12 md:gap-16 items-stretch">
          {/* Photo Column */}
          <div className="flex-shrink-0 md:w-72">
            <div className="h-full rounded-2xl overflow-hidden border border-border relative group shadow-[0_8px_40px_-12px_rgba(0,0,0,0.08)]">
              <img
                src={profilePhotoAsset.url}
                 loading="lazy"
                className="w-full h-full object-cover object-top transition-transform duration-700 ease-in-out group-hover:scale-[1.03]"
              />
              {/* Subtle overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-in-out" />
            </div>
          </div>

          {/* Text Column */}
          <div className="space-y-5 text-muted-foreground text-lg leading-relaxed">
            <p>
              I am a problem solver who enjoys working at the intersection of users and systems.
            </p>
            <p>
              I began with a Bachelor of Technology in Computer Science from Government Engineering College Thrissur and spent my early years in production support and incident management. Working with live systems taught me one clear lesson. When something breaks, it directly impacts the user. That experience shaped how I think about impact, priorities, and root causes.
            </p>
            <p>
              Over time, my approach evolved. I moved from simply fixing issues to understanding why they happen and how they can be prevented. This shift naturally led me into Product Management.
            </p>
            <p>
              Today, I focus on deeply understanding users, breaking down complex problems, and making clear data driven decisions. My goal is simple. Build products that are reliable, useful, and truly solve real problems.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
