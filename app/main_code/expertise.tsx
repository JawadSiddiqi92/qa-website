"use client";
import React from "react";
import { FaBug, FaLaptopCode, FaShieldAlt, FaMobileAlt, FaTachometerAlt } from "react-icons/fa";

const ExpertiseSection: React.FC = () => {
  const expertiseItems = [
    { icon: <FaBug size={24} />, title: "Functional Testing", desc: "Ensure every feature works as expected." },
    { icon: <FaLaptopCode size={24} />, title: "Automation Testing", desc: "Fast, reliable regression coverage." },
    { icon: <FaShieldAlt size={24} />, title: "Security Testing", desc: "Protect your product from vulnerabilities." },
    { icon: <FaMobileAlt size={24} />, title: "Mobile QA", desc: "iOS & Android testing across devices." },
    { icon: <FaTachometerAlt size={24} />, title: "Performance Testing", desc: "Ensure scalability under load." },
  ];

  return (
    <section className="py-16 bg-white">
      <h3 className="text-3xl font-bold text-center mb-8">Our QA Expertise</h3>
      <p className="text-gray-700 max-w-4xl mx-auto mb-10">
      We are a results-driven quality assurance company focused on delivering high-impact software testing services. Our approach to quality is closely aligned with your business goals. With a diverse team skilled in various testing methodologies, tools, domains, and frameworks, we ensure comprehensive test coverage. The QA professionals assigned to your project will bring the technical and industry-specific expertise needed to understand and support its unique requirements.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 max-w-6xl mx-auto px-4">
        {expertiseItems.map(({ icon, title, desc }, idx) => (
          <div key={idx} className="text-center space-y-4 p-6 border rounded-lg hover:shadow-lg transition">
            <div className="text-purple-600 mx-auto">{icon}</div>
            <h4 className="text-xl font-semibold">{title}</h4>
            <p className="text-gray-600">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ExpertiseSection;
