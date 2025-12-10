// components/AccessHubSection.tsx
"use client";

import Image from "next/image";
import type { ReactElement } from "react";

// 🔹 Define props for the component
interface AccessHubSectionProps {
  image1: string;
  image2: string;
}

export default function AccessHubSection({ image1, image2 }: AccessHubSectionProps) {
  return (
    <section className="py-12 bg-white h-[100vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left: Form Section */}
          <div className="bg-gradient-to-b from-blue-50 to-white rounded-xl p-8 shadow-md h-full">
            {/* Heading */}
            <h2 className="moon-dance text-4xl sm:text-[72px] font-bold text-gray-800 mb-4">
              The Fast Access Hub
            </h2>

            {/* Subtext */}
            <p className="text-sm sm:text-base text-gray-600 mb-6 leading-relaxed">
              Be the first to access drop-in flight rates to your favorite locations, trending tour activities, travel and relocation opportunities... Subscribe to join.
            </p>

            {/* Email Form */}
            <form className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Your email
                </label>
                <input
                  type="email"
                  id="email"
                  placeholder="Your email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-full font-medium hover:bg-blue-700 transition text-sm"
              >
                Subscribe
              </button>
            </form>
          </div>

          {/* Right: Images */}
          <div className="grid grid-cols-1 gap-4">
            <div className="relative w-full h-[200px] sm:h-[250px] rounded-xl overflow-hidden shadow-md">
              <Image
                src={image1}
                alt="Woman working on laptop"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="relative w-full h-[200px] sm:h-[250px] rounded-xl overflow-hidden shadow-md">
              <Image
                src={image2}
                alt="Laptop with business documents"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}