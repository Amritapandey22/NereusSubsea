import type { Metadata } from "next";
import HomeContent from "@/components/home/HomeContent";

export const metadata: Metadata = {
  title: "Nereus Subsea | Underwater Ship Maintenance — UAE, Singapore, Greece",
  description:
    "Nereus Subsea provides underwater hull cleaning, inspection and repair for ship owners and managers from branches in the UAE, Singapore and Greece. Available 24/7.",
};

export default function HomePage() {
  return <HomeContent design="flags" />;
}
