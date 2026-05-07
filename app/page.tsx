import HeroA from "./components/home/HeroA";
import ProblemScroll from "./components/home/ProblemScroll";
import WhoWeServe from "./components/home/WhoWeServe";
import PlatformOverview from "./components/home/PlatformOverview";
import WhatLeadersGet from "./components/home/WhatLeadersGet";
import OperationalLayers from "./components/home/OperationalLayers";
import CaseStudies from "./components/home/CaseStudies";
import ROIStrip from "./components/home/ROIStrip";
import HowItWorks from "./components/home/HowItWorks";
import FinalCTA from "./components/home/FinalCTA";
import HomeFAQ from "./components/home/HomeFAQ";
import ScrollVelocityText from "./components/home/ScrollVelocityText";


export default function Home() {
  return (
    <>
      <HeroA />
      <ProblemScroll />
      <WhoWeServe />
      <ScrollVelocityText text="WMS · CRM · FTS · QCS · MTS · 3PL · AI-Powered Operations ·" />
      <HowItWorks />
      <WhatLeadersGet />
      <PlatformOverview />
      <OperationalLayers />
      <ROIStrip />
      <CaseStudies />
      <HomeFAQ />
      <FinalCTA />
    </>
  );
}
