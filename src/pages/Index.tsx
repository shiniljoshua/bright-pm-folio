import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import PMTransition from "@/components/PMTransition";
import Projects from "@/components/Projects";
import Prototypes from "@/components/Prototypes";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import heroBg from "@/assets/hero-bg.png";

const Index = () => (
  <div className="min-h-screen bg-background relative">
    {/* Global PM-themed background */}
    <div
      className="fixed inset-0 z-0 opacity-[0.15] pointer-events-none"
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: "800px",
        backgroundRepeat: "repeat",
      }}
    />
    <div className="relative z-10">
      <Navbar />
      <Hero />
      <About />
      <PMTransition />
      <Projects />
      <Prototypes />
      <Certifications />
      <Contact />
    </div>
  </div>
);

export default Index;
