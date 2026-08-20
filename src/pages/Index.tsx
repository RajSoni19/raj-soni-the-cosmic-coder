import { Suspense, lazy } from "react";
import { useReveal } from "@/hooks/useReveal";
import { SplashScreen } from "@/components/portfolio/SplashScreen";
import { CustomCursor } from "@/components/portfolio/CustomCursor";
import { ScrollProgress } from "@/components/portfolio/ScrollProgress";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";

// Everything below the fold is code-split so the initial paint only pays for
// the splash, navbar and hero.
const About = lazy(() =>
  import("@/components/portfolio/About").then((m) => ({ default: m.About }))
);
const Skills = lazy(() =>
  import("@/components/portfolio/Skills").then((m) => ({ default: m.Skills }))
);
const Experience = lazy(() =>
  import("@/components/portfolio/Experience").then((m) => ({ default: m.Experience }))
);
const Projects = lazy(() =>
  import("@/components/portfolio/Projects").then((m) => ({ default: m.Projects }))
);
const Achievements = lazy(() =>
  import("@/components/portfolio/Achievements").then((m) => ({ default: m.Achievements }))
);
const CodingProfiles = lazy(() =>
  import("@/components/portfolio/CodingProfiles").then((m) => ({ default: m.CodingProfiles }))
);
const Contact = lazy(() =>
  import("@/components/portfolio/Contact").then((m) => ({ default: m.Contact }))
);

const Index = () => {
  useReveal();

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <CustomCursor />
      <ScrollProgress />
      <SplashScreen />
      <Navbar />
      <main>
        <Hero />
        <Suspense fallback={null}>
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Achievements />
          <CodingProfiles />
          <Contact />
        </Suspense>
      </main>
    </div>
  );
};

export default Index;
