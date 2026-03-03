import { Hero } from "@/components/sections/Hero";
import { Skills } from "@/components/sections/Skill";
import { CodeRain } from "@/components/background/CodeRain";

import { HomeClientWrapper } from "@/components/sections/HomeClientWrapper";
import ProjectSection from "@/components/sections/Projects";
import GetInTouch from "@/components/sections/GetInTouch";
import ContactSection from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full text-white selection:bg-emerald-400/30 overflow-x-hidden">
      <CodeRain />

      <HomeClientWrapper>
          <div className="relative z-10 max-w-7xl mx-auto px-5 py-8 md:py-24">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
              {/* 1. HERO (8 columns) */}
              <Hero />

              {/* 2. SKILLS (4 columns) */}
              <Skills />

              {/* 3. PROJECTS (9 columns) */}
              <ProjectSection />

              {/* 4. GET IN TOUCH (3 columns) */}
              <GetInTouch />

              {/* 5. CONTACT (3 columns) */}
              <ContactSection />
            </div>
          </div>
      </HomeClientWrapper>
    </main>
  );
}
