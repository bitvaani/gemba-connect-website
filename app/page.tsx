import HeroOrbital from "./components/home/HeroOrbital";
import HeroA from "./components/home/HeroA";
import ProblemScroll from "./components/home/ProblemScroll";
import PlatformOverview from "./components/home/PlatformOverview";
import WhatLeadersGet from "./components/home/WhatLeadersGet";
import OperationalLayers from "./components/home/OperationalLayers";
import CaseStudies from "./components/home/CaseStudies";
import ROI from "./components/home/ROI";
import HowItWorks from "./components/home/HowItWorks";
import FinalCTA from "./components/home/FinalCTA";


export default function Home() {
  return (
    <>
      <HeroA />
      <ProblemScroll />
      <PlatformOverview />
      <HeroOrbital />
      <WhatLeadersGet />
      <OperationalLayers />
      <CaseStudies />
      <ROI />
      <HowItWorks />
      <FinalCTA />
    </>
  );
}
