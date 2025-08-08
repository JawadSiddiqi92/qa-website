"use client";

import React, { useState } from "react";
import {
  FaClipboardCheck,
  FaPenFancy,
  FaFlask,
  FaSearch,
  FaRocket,
} from "react-icons/fa";

const steps = [
  {
    icon: <FaClipboardCheck size={24} className="text-purple-400" />,
    title: "Planning & Strategy",
    desc: "We define your testing goals, the scope of coverage, and the testing methodology that aligns with your product vision.",
  },
  {
    icon: <FaPenFancy size={24} className="text-purple-400" />,
    title: "Test Case Design",
    desc: "Well-structured test scenarios and cases are built to validate your app’s functionality, edge cases, and flows.",
  },
  {
    icon: <FaFlask size={24} className="text-purple-400" />,
    title: "Environment Setup",
    desc: "We configure the required environments and testing tools to simulate real-world usage conditions.",
  },
  {
    icon: <FaSearch size={24} className="text-purple-400" />,
    title: "Execution & Validation",
    desc: "Tests are executed using manual and/or automated strategies to detect bugs, inconsistencies, or regressions.",
  },
  {
    icon: <FaRocket size={24} className="text-purple-400" />,
    title: "Reporting & Delivery",
    desc: "Clear, insightful reporting that summarizes test outcomes, key findings, and actionable recommendations.",
  },
];

const SoftwareTestingWorkflow: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handleClick = (index: number) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Left side content */}
        <div>
          <h3 className="text-3xl font-bold mb-6">How Software Testing Works</h3>
          <p className="text-gray-700">
            Our approach to software testing consists of five crucial phases. Each one plays a specific role in verifying quality, ensuring performance, and delivering a robust experience. By understanding the function of each step, you’ll gain insight into how QA integrates seamlessly into your development lifecycle.
          </p>
        </div>

        {/* Right side clickable rows */}
        <div className="flex flex-col gap-4">
          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-[#1b1b1b] text-white rounded-lg shadow-md cursor-pointer transition hover:shadow-lg"
              onClick={() => handleClick(index)}
            >
              <div className="flex items-center p-4">
                <div className="mr-4">{step.icon}</div>
                <h4 className="text-lg font-semibold">{step.title}</h4>
              </div>
              {activeIndex === index && (
                <div className="px-12 pb-4 text-sm text-gray-300">
                  {step.desc}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SoftwareTestingWorkflow;
