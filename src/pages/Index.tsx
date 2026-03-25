import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import PMTransition from "@/components/PMTransition";
import Projects from "@/components/Projects";
import Prototypes from "@/components/Prototypes";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";

const Index = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <Hero />
    <About />
    <PMTransition />
    <Projects />
    <Prototypes />
    <Certifications />
    <Contact />
  </div>
);

export default Index;
