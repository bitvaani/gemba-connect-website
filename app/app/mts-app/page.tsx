import Hero from "./_components/sections/Hero";
import ProductIntro from "./_components/sections/ProductIntro";
import NumberedFeatures from "./_components/sections/NumberedFeatures";
import Phone3DShowcase from "./_components/sections/Phone3DShowcase";
import AppScreens from "./_components/sections/AppScreens";
import HowItWorks from "./_components/sections/HowItWorks";
import Metrics from "./_components/sections/Metrics";
import Pricing from "./_components/sections/Pricing";
import Testimonials from "./_components/sections/Testimonials";
import Contact from "./_components/sections/Contact";
import ScrollVelocityText from "./_components/ScrollVelocityText";
import SectionDivider from "./_components/SectionDivider";

export default function MtsAppPage() {
  return (
    <>
      <Hero />
      <ScrollVelocityText text="Maintenance Tracking System · AI Predictive · Real-Time Monitoring ·" />
      <ProductIntro />
      <SectionDivider label="Features" />
      <NumberedFeatures />
      <Phone3DShowcase />
      <ScrollVelocityText text="Dashboard · Predictions · Escalation · Analytics · Calendar ·" />
      <AppScreens />
      <SectionDivider label="Process" />
      <HowItWorks />
      <Metrics />
      <SectionDivider label="Plans" />
      <Pricing />
      <Testimonials />
      <SectionDivider label="Get Started" />
      <Contact />
    </>
  );
}
