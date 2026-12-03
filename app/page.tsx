import Hero from "@/components/Hero";
import AboutScroll from "@/components/AboutScroll";
import Stack from "@/components/Stack";
import Experience from "@/components/Experience";
import PersonalProjects from "@/components/PersonalProjects";


export default function Home() {
  
  return (
    <main className="flex flex-col justify-center">
      <Hero />

      <section id="about">
        <AboutScroll />
      </section>

      <section id="stack">
        <Stack />
      </section>

      <section id="experience">
        <Experience />
      </section>

      <section id="projects">
        <PersonalProjects />
      </section>
      
    </main>
  );
}
