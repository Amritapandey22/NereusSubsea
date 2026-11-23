import type { Metadata } from "next";
import HomeContent from "@/components/home/HomeContent";

// The homepage with the earlier hero design (the "classic" overview film and its close-up pictures), kept beside
// the live homepage so the two can be compared. Not linked from the site and not indexed.
export const metadata: Metadata = {
  title: "Nereus Subsea | Homepage, design B",
  description: "Alternative homepage hero design for review.",
  alternates: { canonical: "/" },
  robots: { index: false },
};

export default function HomeDesignBPage() {
  return <HomeContent design="classic" />;
}
