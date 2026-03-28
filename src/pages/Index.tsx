import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import PMTransition from "@/components/PMTransition";
import Projects from "@/components/Projects";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";

const Index = () => (
  <div className="min-h-screen bg-background grain-overlay">
    <Navbar />
    <Hero />
    <About />
    <PMTransition />
    <Projects />
    <Certifications />
    <Contact />
  </div>
);

export default Index;
