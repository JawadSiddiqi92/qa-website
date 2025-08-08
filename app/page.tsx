"use client";

import { useRef } from "react";
import Navbar from "./main_code/nav_bar";
import Services from "./main_code/services";
import ReliablePartnerSection from "./main_code/why_us";
import ExpertiseSection from "./main_code/expertise";
import SoftwareTestingWorkflow from "./main_code/software-testing-workflow";
import SuccessStories from "./main_code/success-stories";
import CtaBanner from "./main_code/contact-us-banner";

export default function Home() {
  const sectionRefs: { [key: string]: React.RefObject<HTMLDivElement> } = {
    services: useRef(null),
    whyUs: useRef(null),
    expertise: useRef(null),
    workflow: useRef(null),
    successstories: useRef(null),
  };

  const scrollToSection = (section: string) => {
    const target = sectionRefs[section]?.current;
    if (target) {
      const yOffset = -40; // Adjust based on navbar height (try -100 or -72 if needed)
      const y = target.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };
  

  return (
    <div className="bg-gray-100">
      <Navbar onNavClick={scrollToSection} />
      
      <div ref={sectionRefs.services}>
        <Services />
      </div>
      <div ref={sectionRefs.whyUs}>
        <ReliablePartnerSection />
      </div>
      <div ref={sectionRefs.successstories}>
        <SuccessStories />
      </div>
      <div>
        <CtaBanner />
      </div>
      <div ref={sectionRefs.expertise}>
        <ExpertiseSection />
      </div>
      <div ref={sectionRefs.workflow}>
        <SoftwareTestingWorkflow />
      </div>
    </div>
  );
}
