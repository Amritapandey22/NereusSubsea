import { preload } from "react-dom";
import SiteShell from "@/components/layout/SiteShell";
import About from "./About";
import Branches from "./Branches";
import Certifications from "./Certifications";
import GreenInitiatives from "./GreenInitiatives";
import Hero from "./Hero";
import Insights from "./Insights";
import Ports from "./Ports";
import Services from "./Services";
import Testimonials from "./Testimonials";

// The whole homepage. Two routes show it, differing only in the hero's overview film (scripts/data/hero-hubs.js):
// "/" with the flags-popping overview and "/abc" with the earlier one, so the two designs can be compared.
export default function HomeContent({ design }: { design: "flags" | "classic" }) {
  // The hero film's first frame is the largest thing on screen: fetch it ahead of everything else.
  preload("/assets/home/hero/intro-poster.jpg", { as: "image", fetchPriority: "high" });

  return (
    <SiteShell script="home" home>
      <main id="main">
        <Hero design={design} />
        <About />
        <Services />
        <GreenInitiatives />
        <Certifications />
        <Ports />
        <Testimonials />
        <Branches />
        <Insights />
      </main>
    </SiteShell>
  );
}
