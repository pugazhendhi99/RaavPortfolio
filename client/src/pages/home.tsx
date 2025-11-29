import { useEffect } from "react";
import Lenis from "lenis";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { Skills } from "@/components/sections/skills";
import { Projects } from "@/components/sections/projects";
import { Experience } from "@/components/sections/experience";
import { Goal } from "@/components/sections/goal";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      // direction: "vertical", // Removed invalid property
      // gestureDirection: "vertical", // Removed invalid property
      // smooth: true, // Removed invalid property (it's default behavior now)
      // smoothTouch: false, // Removed
      // touchMultiplier: 2, // Removed
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen w-full bg-background text-foreground overflow-x-hidden selection:bg-blue-500/30">
      <Navbar />
      <main>
        <Hero />
        <Skills />
        <Projects />
        <Experience />
        <Goal />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
