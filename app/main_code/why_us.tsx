"use client";

import React from "react";

export default function ReliablePartnerSection() {
  return (
    <section className="bg-[#f0f9ff] py-12 px-4 text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
        Your Trusted Quality Assurance Partner
      </h2>
      <p className="text-gray-700 max-w-4xl mx-auto mb-10">
        Our QA team works with clients worldwide and is always open to new challenges. We don’t just test software — we collaborate, advise, and optimize quality at every stage of your development lifecycle. By identifying and addressing issues proactively, we help you ship faster and with greater confidence.
      </p>

      <div className="bg-[#1b1b1b] text-white rounded-2xl p-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 max-w-6xl mx-auto">
        <div>
          <p className="text-4xl font-bold text-teal-400">10</p>
          <p className="text-sm mt-1">years of QA experience</p>
        </div>
        <div>
          <p className="text-4xl font-bold text-teal-400">81%</p>
          <p className="text-sm mt-1">senior and mid-level specialists</p>
        </div>
        <div>
          <p className="text-4xl font-bold text-teal-400">ISTQB</p>
          <p className="text-sm mt-1">certified professionals</p>
        </div>
        <div>
          <p className="text-4xl font-bold text-teal-400">1–3 days</p>
          <p className="text-sm mt-1">to begin your QA project</p>
        </div>
        <div>
          <p className="text-4xl font-bold text-teal-400">6</p>
          <p className="text-sm mt-1">QA hubs worldwide</p>
        </div>
      </div>
    </section>
  );
}
