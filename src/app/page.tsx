import { AmbientBackground } from "@/components/layout/AmbientBackground";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Profile } from "@/components/sections/Profile";
import { Projects } from "@/components/sections/Projects";
import { TechStack } from "@/components/sections/TechStack";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <AmbientBackground />
      <Header />
      <main
        id="main-content"
        className="relative z-10 w-full flex-1 pt-24 sm:pt-28"
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-4 pb-12 sm:gap-20 sm:px-6 sm:pb-16 lg:gap-24 lg:px-8">
          <Profile />
          <Experience />
          <Education />
          <TechStack />
          <Projects />
          <Contact />
        </div>
      </main>
      <Footer />
    </>
  );
}
