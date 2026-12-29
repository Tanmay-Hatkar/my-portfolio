import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import ResearchTeaser from "@/components/ResearchTeaser";
import SpotTheError from "@/components/SpotTheError";
import Work from "@/components/Work";

export default function Home() {
  return (
    <>
      <Hero />
      <Experience />
      <Work />
      <ResearchTeaser />
      <SpotTheError />
      <Contact />
    </>
  );
}
