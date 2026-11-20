import type { Metadata } from "next";
import { preload } from "react-dom";
import About from "@/components/home/About";
import Branches from "@/components/home/Branches";
import Certifications from "@/components/home/Certifications";
import GreenInitiatives from "@/components/home/GreenInitiatives";
import Hero from "@/components/home/Hero";
import Insights from "@/components/home/Insights";
import Ports from "@/components/home/Ports";
import Services from "@/components/home/Services";
import Testimonials from "@/components/home/Testimonials";
import SiteShell from "@/components/layout/SiteShell";

export const metadata: Metadata = {
  title: "Nereus Subsea | Underwater Ship Maintenance — UAE, Singapore, Greece",
  description:
    "Nereus Subsea provides underwater hull cleaning, inspection and repair for ship owners and managers from branches in the UAE, Singapore and Greece. Available 24/7.",
};

export default function HomePage() {
  // The hero film's first frame is the largest thing on screen: fetch it ahead of everything else.
  preload("/assets/home/hero/hero-film-poster.jpg", { as: "image", fetchPriority: "high" });

  return (
    <SiteShell script="home" home>
      <main id="main">
        <Hero />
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
