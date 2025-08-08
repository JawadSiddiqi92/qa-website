'use client';

import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation"; // App Router uses this, not 'next/router'

const stories = [
  {
    title: "DECENTRALIZED RETAIL SOLUTION",
    description:
      "A blockchain-powered eCommerce platform using smart tokens and secure identity layers for frictionless transactions.",
    image: "/images/story1.jpg",
  },
  {
    title: "RAILNET EXPRESS",
    description:
      "Modern railway solutions enabling real-time ticketing, smart boarding, and data-driven passenger insights.",
    image: "/images/story2.jpg",
  },
  {
    title: "NORDIC INFRASTRUCTURE GROUP",
    description:
      "One of Scandinavia’s top construction firms revamped their legacy system for smoother operations and project tracking.",
    image: "/images/story3.jpg",
  },
];

const SuccessStories = () => {
  const router = useRouter();

  const handleViewAll = () => {
    router.push("/main_code/view-all-stories");
  };

  return (
    <section className="py-16 bg-white text-gray-800">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">Client Success Highlights</h2>
        <div className="grid md:grid-cols-4 gap-6">
          {stories.map((story, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="h-40 w-full relative">
                <Image
                  src={story.image}
                  alt={story.title}
                  layout="fill"
                  objectFit="cover"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold mb-2">{story.title}</h3>
                <p className="text-sm text-gray-600">{story.description}</p>
              </div>
            </div>
          ))}

          {/* 4th Box */}
          <div className="bg-blue-600 text-white rounded-lg p-6 flex flex-col justify-center items-center text-center">
            <h3 className="text-5xl font-bold">500+</h3>
            <p className="uppercase text-sm tracking-wide mt-2 mb-4">Happy Clients</p>
            <p>Delivering innovative solutions across 10+ years of experience.</p>
            <button
              onClick={handleViewAll}
              className="mt-6 px-4 py-2 border border-white rounded hover:bg-white hover:text-blue-600 transition"
            >
              View All Stories
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SuccessStories;
