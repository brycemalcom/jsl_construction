import { Hero } from "@/components/blocks/Hero";
import { StatesServed } from "@/components/blocks/StatesServed";
import { ServiceBuckets } from "@/components/blocks/ServiceBuckets";
import { AboutPreview } from "@/components/blocks/AboutPreview";
import { StressBlock } from "@/components/blocks/StressBlock";
import { StatsStrip } from "@/components/blocks/StatsStrip";
import { TestimonialPreview } from "@/components/blocks/TestimonialPreview";
import { TrustBadges } from "@/components/blocks/TrustBadges";
import { ContactCTA } from "@/components/blocks/ContactCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatesServed />
      <ServiceBuckets />
      <AboutPreview />
      <StressBlock />
      <StatsStrip />
      <TestimonialPreview />
      <TrustBadges />
      <ContactCTA />
    </>
  );
}
