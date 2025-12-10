// components/FeatureSection.tsx
import Image from "next/image";
import type { ReactElement } from "react";

interface Feature {
  title: string;
  image: string;
  icon: ReactElement;
}

export default function BrandFeatures() {
  const features: Feature[] = [
    {
      title: "Fast and Seamless Application process",
      image: "/images/feature1.png",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v6a2 2 0 002 2h2v4l4 4h6a2 2 0 002-2v-6a2 2 0 00-2-2h-2V7a2 2 0 00-2-2h-2z" />
        </svg>
      ),
    },
    {
      title: "Track Your Application Progress from anywhere",
      image: "/images/feature2.png",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8v6h-8V7z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 13h8v6h-8v-6z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 13l4 4m0 0l4-4m-4 4v-8" />
        </svg>
      ),
    },
    {
      title: "Manage Your Bookings from Your Comprehensive Dashboard",
      image: "/images/feature3.png",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      ),
    },
  ];

  return (
    <section className="py-12 bg-blue-50">
      {/* Logos Row */}
      <div className="max-w-[full] mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="flex flex-wrap w-[100%] justify-center items-center gap-8 md:gap-16">
          <Image src="/images/iata-logo.png" alt="IATA" width={80} height={40} className="grayscale opacity-70 hover:opacity-100 transition" />
          <Image src="/images/nanta-logo.png" alt="TNANTA" width={120} height={40} className="grayscale opacity-70 hover:opacity-100 transition" />
          <Image src="/images/ncaa-logo.png" alt="ICAO" width={60} height={60} className="grayscale opacity-70 hover:opacity-100 transition" />
          <Image src="/images/airlines-logo.png" alt="Airlines" width={40} height={40} className="grayscale opacity-70 hover:opacity-100 transition" />
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 bg-[#4B7EFF] rounded-3xl md:grid-cols-3 gap-8 relative p-[12px] lg:p-[40px]">
          {features.map((feature, index) => (
            <div key={index} className="bg-white rounded-xl shadow-md p-6 text-center relative text-[#4B7EFF]">
              {/* 🔥 FIXED: Square container with overflow-hidden */}
              <div className="relative mx-auto w-[200px] h-[200px] mb-4 rounded-full border-8 border-blue-700 overflow-hidden bg-gray-100">
                <Image
                  src={feature.image}
                  alt={feature.title}
                  fill
                  className="object-cover"
                
                />
                {/* <div className="absolute inset-0 flex items-center justify-center bg-blue-600 rounded-full opacity-10">
                  {feature.icon}
                </div> */}
              </div>
              <h3 className="text-lg font-semibold text-[#4B7EFF] mb-2">{feature.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}