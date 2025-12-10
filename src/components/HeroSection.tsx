// components/HeroSection.tsx
import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative h-[auto] bg-gradient-to-t from-[#7285B4] to-[#FCFDFF] overflow-hidden max-h-[auto]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
              Your Trusted Partner In Global Travel
            </h1>
            <p className="text-lg text-gray-600 max-w-lg">
              The right partners you need to get around the world from any where you are.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/get-started"
                className="bg-gradient-to-t from-[#071736] to-[#14429C] text-white px-6 py-3 rounded-full text-lg font-medium hover:bg-blue-700 transition text-center"
              >
                Get started
              </Link>
              <Link
                href="/procedure"
                className="border border-blue-600 text-blue-600 px-6 py-3 rounded-full text-lg font-medium hover:bg-blue-50 transition text-center"
              >
                Procedure
              </Link>
            </div>
          </div>

          {/* Image / Illustration */}
          <div className="relative">
            <Image
              src="/images/heroImage.png"
              alt="Woman using laptop for travel planning"
              width={600}
              height={400}
            />
            {/* Optional: Add floating cards like in the screenshot */}
           
          </div>
        </div>
      </div>

      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-blue-100 to-transparent opacity-50 rounded-l-full"></div>
      <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-gradient-to-r from-indigo-100 to-transparent opacity-50 rounded-r-full"></div>
    </section>
  );
}