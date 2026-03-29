import { lazy, Suspense } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";

const About = lazy(() => import("@/components/About"));
const PMTransition = lazy(() => import("@/components/PMTransition"));
const Projects = lazy(() => import("@/components/Projects"));
const Certifications = lazy(() => import("@/components/Certifications"));
const Contact = lazy(() => import("@/components/Contact"));

const SectionFallback = () => (
  <div className="min-h-[200px]" />
);

const Index = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <Hero />
    <Suspense fallback={<SectionFallback />}>
      <About />
    </Suspense>
    <Suspense fallback={<SectionFallback />}>
      <PMTransition />
    </Suspense>
    <Suspense fallback={<SectionFallback />}>
      <Projects />
    </Suspense>
    <Suspense fallback={<SectionFallback />}>
      <Certifications />
    </Suspense>
    <Suspense fallback={<SectionFallback />}>
      <Contact />
    </Suspense>
  </div>
);

export default Index;
