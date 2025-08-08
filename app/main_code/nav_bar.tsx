"use client";

import React, { useState } from "react";

import ContactUsModal from "./contact-us";

interface NavbarProps {
  onNavClick: (sectionId: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavClick }) => {
    const [isContactOpen, setIsContactOpen] = useState(false);
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);


  const navItems = [
    { label: "Services", id: "services" },
    { label: "Company", id: "whyUs" },
    { label: "Success Stories", id: "successstories" },
    { label: "Expertise", id: "expertise" },
    { label: "Workflow", id: "workflow" },
  ];

  const handleNavClick = (id: string) => {
    onNavClick(id);
    setIsDrawerOpen(false); // close drawer on nav click
  };

  return (
    <>
      <nav className="bg-white shadow-md fixed w-full z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          {/* Logo / Brand */}
          <div className="text-xl font-bold text-gray-800">My Company Name</div>

          {/* Desktop Nav */}
          <ul className="hidden md:flex space-x-8 text-gray-700 font-medium">
            {navItems.map((item) => (
              <li key={item.id} className="flex items-center">
                <button
                  className="hover:text-blue-500 focus:outline-none"
                  onClick={() => handleNavClick(item.id)}
                >
                  {item.label}
                </button>
              </li>
            ))}
            <li className="flex items-center">
              <button 
                onClick={() => setIsContactOpen(true)}
                className="relative inline-flex items-center justify-center overflow-hidden text-sm font-semibold text-white bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full px-6 py-2 shadow-md hover:from-emerald-600 hover:to-emerald-700 focus:outline-none transition-all duration-200"
              >
                Get a Quote
              </button>

              {/* Modals */}
              <ContactUsModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
          </li>

          </ul>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              className="text-gray-800 text-2xl"
              aria-label="Open Menu"
              onClick={() => setIsDrawerOpen(true)}
            >
              ☰
            </button>
          </div>
        </div>
      </nav>

      {/* Drawer for Mobile */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out z-50 ${
          isDrawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center px-4 py-4 border-b">
          <span className="text-xl font-bold text-gray-800">Company Logo</span>
          <button
            className="text-gray-800 text-2xl"
            aria-label="Close Menu"
            onClick={() => setIsDrawerOpen(false)}
          >
            ✕
          </button>
        </div>

        <ul className="flex flex-col space-y-4 px-6 py-6 text-gray-700 font-medium">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                className="hover:text-blue-500 w-full text-left"
                onClick={() => handleNavClick(item.id)}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Optional backdrop */}
      {isDrawerOpen && (
        <div
          className="fixed inset-0 bg-black opacity-30 z-40"
          onClick={() => setIsDrawerOpen(false)}
        />
      )}
    </>
  );
};

export default Navbar;
