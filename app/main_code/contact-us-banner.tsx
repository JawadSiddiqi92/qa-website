import React, { useState } from "react";

import ContactUsModal from "./contact-us";


const CtaBanner = () => {
    const [isContactOpen, setIsContactOpen] = useState(false);
  return (
    <section className="bg-gradient-to-r from-gray-800 to-gray-700 py-8">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
        <h2 className="text-white text-xl md:text-2xl font-semibold text-center md:text-left">
          Empower your business with our expert Quality Assurace Team.
        </h2>
        <button 
        onClick={() => setIsContactOpen(true)}
        className="bg-emerald-500 text-white font-bold px-6 py-2 rounded hover:bg-emerald-600 transition">
          Get a Quote
        </button>

        {/* Modals */}
        <ContactUsModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
      </div>
    </section>
  );
};

export default CtaBanner;
