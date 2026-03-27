import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import PMTransition from "@/components/PMTransition";
import Projects from "@/components/Projects";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";

const Index = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <Hero />
    <About />
    {/* Dan Olsen Quote — Full-width editorial break */}
    <section className="py-24 md:py-32 px-6" style={{ backgroundColor: "hsl(210 40% 98%)" }}>
      <div className="container mx-auto max-w-3xl text-center">
        <blockquote className="font-serif text-2xl md:text-3xl lg:text-4xl italic text-foreground/80 leading-relaxed">
          "The biggest risk is not taking any risk. In a world that's changing really quickly, the only strategy that is guaranteed to fail is not taking risks."
        </blockquote>
        <p className="mt-6 text-sm font-medium tracking-widest uppercase text-muted-foreground/50">
          — Dan Olsen
        </p>
      </div>
    </section>
    <PMTransition />
    <Projects />
    <Certifications />
    <Contact />
  </div>
);

export default Index;
