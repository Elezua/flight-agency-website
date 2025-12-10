// components/ServicesSection.tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import type { ReactElement } from "react";

// 🔹 Define service data structure
interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
  icon?: ReactElement; // Optional icon for tab (if needed later)
}

// 🔹 Define props for the component
interface ServicesSectionProps {
  services: Service[];
}

export default function ServicesSection({ services }: ServicesSectionProps) {
  const [activeServiceId, setActiveServiceId] = useState<string>(services[0]?.id || "");

  // Find active service
  const activeService = services.find((s) => s.id === activeServiceId) || services[0];

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <h2 className="text-2xl font-bold text-gray-800 mb-8">Our Services</h2>

        {/* Tabs */}
        <div className="flex flex-wrap gap-4 mb-8">
          {services.map((service) => (
            <button
              key={service.id}
              onClick={() => setActiveServiceId(service.id)}
              className={`px-6 py-3 rounded-full border text-sm font-medium transition-all duration-200 whitespace-nowrap
                ${activeServiceId === service.id
                  ? "border-blue-500 bg-blue-50 text-blue-700"
                  : "border-gray-300 text-gray-700 hover:border-gray-400 hover:bg-gray-50"
                }`}
              aria-current={activeServiceId === service.id ? "true" : "false"}
            >
              {service.title}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="bg-blue-50 rounded-xl p-[12px] md:p-12 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Image */}
            <div className="relative w-full h-[300px] md:h-[400px] rounded-lg overflow-hidden">
              <Image
                key={activeService.id}  // ✅ Forces re-render when service changes
                src={activeService.image}
                alt={activeService.title}
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Text Content */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-gray-800">{activeService.title}</h3>
              <p className="text-gray-600 leading-relaxed">{activeService.description}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}