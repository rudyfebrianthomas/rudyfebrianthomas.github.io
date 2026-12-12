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
        className="relative z-10 w-full flex-1 pt-20 sm:pt-24"
      >
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-16 px-4 pb-14 sm:gap-20 sm:px-6 sm:pb-20">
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
