"use client"

import Link from 'next/link';
import Image from "next/image";
import React, { useState } from "react";

import SetDemoPopUp from './set_demo_pop_up';
import ContactUsModal from './contact-us';

const Services: React.FC = () => {
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  
  return (
    <main className="p-8">
  <div className="relative w-full max-w-screen-xl mx-auto h-[400px] rounded overflow-hidden shadow-lg">
    <img
      src="/src/main_bg.png"
      alt="QA Services Background"
      className="w-full h-full object-cover"
    />

    {/* Overlay Text */}
    <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-start p-6 sm:p-10 text-white">
      <h1 className="text-3xl sm:text-5xl font-extrabold mb-4">
        Software Testing & QA Services Company
      </h1>
      <p className="text-base sm:text-lg leading-relaxed max-w-4xl mb-6">
        We serve startups, agencies, and established software companies across all platforms and
        industries (web, mobile, cloud, APIs, etc.). Our services include manual and automation
        testing, functional and UI QA, performance and security testing, UX improvement audits,
        and product enhancement consultation.
      </p>

      <div className="flex w-full max-w-4xl">
        <button 
          onClick={() => setIsDemoOpen(true)}
          className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-300">
          Book a Demo
        </button>

        <button 
          onClick={() => setIsContactOpen(true)}
          className="ml-auto border-2 border-purple-500 text-purple-200 hover:text-white hover:bg-purple-600 font-semibold py-2 px-6 rounded-lg transition duration-300">
          Contact Us
        </button>

        {/* Modals */}
        <SetDemoPopUp isOpen={isDemoOpen} onClose={() => setIsDemoOpen(false)} />
        <ContactUsModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
      </div>

    </div>
  </div>
</main>


  );
};

export default Services;
