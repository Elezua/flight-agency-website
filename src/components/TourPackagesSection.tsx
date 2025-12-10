// components/TourPackagesSection.tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { ReactElement } from "react";

// 🔹 Define tour package structure
interface TourPackage {
  id: string;
  title: string;
  location: string;
  price: string;
  image: string;
  description: string;
  buttonText: string;
}

// 🔹 Define props for the component
interface TourPackagesSectionProps {
  packages: TourPackage[];
  showPagination?: boolean; // Optional: if you want to disable pagination in some contexts
}

export default function TourPackagesSection({
  packages,
  showPagination = true,
}: TourPackagesSectionProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const toursPerPage = 6;

  // Calculate pagination
  const totalPages = Math.ceil(packages.length / toursPerPage);
  const startIndex = (currentPage - 1) * toursPerPage;
  const currentTours = packages.slice(startIndex, startIndex + toursPerPage);

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      // Optional: scroll to top of section
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title + See All Button */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
          <h2 className="text-2xl font-bold text-gray-800">Tour Packages</h2>
          <Link
            href="/tours"
            className="bg-transparent text-gray-800 px-6 py-2 rounded-full text-sm font-medium hover:opacity-90 transition inline-block text-center"
          >
            See All
          </Link>
        </div>

        {/* Tour Packages Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentTours.map((pkg) => (
            <div
              key={pkg.id}
              className="bg-white rounded-xl shadow-md overflow-hidden transition-transform hover:scale-[1.02] hover:shadow-lg"
            >
              {/* Image */}
              <div className="relative w-full h-[200px]">
                <Image
                  src={pkg.image}
                  alt={pkg.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              {/* Content */}
              <div className="p-3 sm:p-10">
                <span className="text-xs text-gray-500 uppercase tracking-wide">
                  {pkg.location}
                </span>
                <h3 className="text-lg font-semibold text-gray-800 mt-2">
                  {pkg.title}
                </h3>
                <p className="text-sm text-gray-600 mt-2 line-clamp-3">
                  {pkg.description}
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-lg font-bold text-gray-800">
                    {pkg.price}
                  </span>
                  <button className="bg-gradient-to-t from-[#071736] to-[#14429C] text-white px-4 py-2 rounded-full text-sm font-medium hover:opacity-90 transition">
                    {pkg.buttonText}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {showPagination && totalPages > 1 && (
          <div className="flex justify-center mt-10 space-x-2">
            <button
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                currentPage === 1
                  ? "text-gray-400 cursor-not-allowed"
                  : "text-blue-600 hover:bg-blue-50"
              }`}
            >
              Previous
            </button>

            {[...Array(totalPages)].map((_, i) => {
              const page = i + 1;
              return (
                <button
                  key={page}
                  onClick={() => goToPage(page)}
                  className={`w-10 h-10 rounded-full text-sm font-medium transition ${
                    currentPage === page
                      ? "bg-blue-600 text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                  aria-label={`Page ${page}`}
                >
                  {page}
                </button>
              );
            })}

            <button
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                currentPage === totalPages
                  ? "text-gray-400 cursor-not-allowed"
                  : "text-blue-600 hover:bg-blue-50"
              }`}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </section>
  );
}