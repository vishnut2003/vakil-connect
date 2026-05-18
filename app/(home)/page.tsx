import { AppCta } from "./_components/app-cta";
import { BecomeALawyer } from "./_components/become-a-lawyer";
import { FeaturedLawyers } from "./_components/featured-lawyers";
import { Hero } from "./_components/hero";
import { HowItWorks } from "./_components/how-it-works";
import { PracticeAreas } from "./_components/practice-areas";
import { Stats } from "./_components/stats";
import { Testimonials } from "./_components/testimonials";
import { WhyUs } from "./_components/why-us";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <PracticeAreas />
      <HowItWorks />
      <FeaturedLawyers />
      <WhyUs />
      <Testimonials />
      <AppCta />
      <BecomeALawyer />
    </>
  );
}
