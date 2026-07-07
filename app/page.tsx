import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Hero } from "@/components/sections/hero";
import { Intro } from "@/components/sections/intro";
import { ReformerPilates } from "@/components/sections/reformer-pilates";
import { TrainingApproach } from "@/components/sections/training-approach";
import { Offers } from "@/components/sections/offers";
import { WhyStudio37 } from "@/components/sections/why-studio37";
import { StudioExperience } from "@/components/sections/studio-experience";
import { Process } from "@/components/sections/process";
import { Testimonials } from "@/components/sections/testimonials";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <Intro />
        <ReformerPilates />
        <TrainingApproach />
        <Offers />
        <WhyStudio37 />
        <StudioExperience />
        <Process />
        <Testimonials />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
