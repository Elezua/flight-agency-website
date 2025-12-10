"use client";

import { useState } from "react";
import Link from "next/link";
import type { ReactElement } from "react";

// 🔹 Define location structure (Maintained from your input)
interface Location {
  id: string;
  name: string;
  image: string;
}

// 🔹 Define props for the component (Maintained from your input)
interface TopLocationsSectionProps {
  locations: Location[];
}

/**
 * Reusable component for a single location card.
 * Handles the responsive overlay and hover effects.
 */
const LocationCard: React.FC<{ location: Location; className: string }> = ({ location, className }) => {
  // Use location.name for alt text, split by comma for cleaner display name
  const displayName = location.name.split(',')[0];

  return (
    <Link
      href={`/location/${location.id}`}
      className={`
        relative group overflow-hidden rounded-xl shadow-lg transition-all duration-300 transform hover:scale-[1.01]
        ${className}
      `}
    >
      {/* Image with object-cover and transition for a subtle zoom effect */}
      <img
        src={location.image}
        alt={location.name}
        className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-[1.03]"
        // Fallback placeholder in case the image URL fails
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = "https://placehold.co/400x300/e5e7eb/4b5563?text=Image+Load+Failed";
        }}
      />

      {/* 1. Mobile/Small Screen Overlay: Always visible, subtle gradient at bottom. */}
      {/* This is hidden on large screens using lg:hidden */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4 lg:hidden">
        <h3 className="text-white text-lg font-bold drop-shadow-lg">
          {displayName}
        </h3>
      </div>

      {/* 2. Large Screen Hover Overlay: Hidden by default, smooth appearance on hover, full dark background, centered text. */}
      {/* This is only visible on large screens using hidden lg:flex */}
      <div className="
        absolute inset-0 transition-opacity duration-500 bg-black/70
        opacity-0 group-hover:opacity-100
        hidden lg:flex items-center justify-center
      ">
        <h3 className="text-white text-2xl font-extrabold text-center tracking-wide drop-shadow-lg">
          {displayName}
        </h3>
      </div>
    </Link>
  );
};


export default function TopLocationsSection({ locations }: TopLocationsSectionProps) {
  // Ensure we have at least 7 items for the specific layout
  const top7 = locations.slice(0, 7);

  if (top7.length < 7) {
    // Handle case where not enough data is provided for the 7-block grid
    return (
      <section className="py-12 bg-white text-center text-gray-500">
        <p>Not enough locations provided to render the full grid layout.</p>
      </section>
    );
  }

  // Destructure the first 7 locations for clear, index-based access
  const [card1, card2, card3, card4, card5, card6, card7] = top7;

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Top Locations</h2>

        {/* Bento Grid Layout */}
        <div
          className="
            grid
            grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
            auto-rows-[12rem] lg:auto-rows-[15rem] /* Sets the base row height for consistent spanning */
            gap-4 lg:gap-6
          "
        >
          {/* 1. Tall Left (Doha) - Spans 2 rows, 1 column */}
          <LocationCard
            location={card1}
            // Mobile: 1 col span / Desktop: 2 row span, col 1 start
            className="lg:row-span-2 lg:row-start-1 lg:col-start-1"
          />

          {/* 2. Top Middle (Paris) - Standard size */}
          <LocationCard
            location={card2}
            className="lg:row-start-1 lg:col-start-2"
          />

          {/* 3. Top Right (Berlin) - Standard size */}
          <LocationCard
            location={card3}
            className="lg:row-start-1 lg:col-start-3"
          />

          {/* 4. Tall Middle (Maastricht) - NEW LAYOUT: Spans 2 rows, 1 column. */}
          <LocationCard
            location={card4}
            className="lg:col-span-1 lg:row-start-2 lg:col-start-2 lg:row-span-2"
          />

          {/* 5. Tall Right (Chinatown) - Spans 2 rows, starts next to Tall Middle */}
          <LocationCard
            location={card5}
            className="lg:row-span-2 lg:row-start-2 lg:col-start-3"
          />

          {/* 6. Bottom Left (Amsterdam) - Standard size, sits under Card 1 */}
          <LocationCard
            location={card6}
            className="lg:row-start-3 lg:col-start-1"
          />

          {/* 7. Wide Bottom (Toronto) - Spans 2 columns, fills the remaining space */}
          <LocationCard
            location={card7}
            className="lg:col-span-3 lg:row-start-4 lg:col-start-1"
          />

        </div>

        {/* See More Button (Styled to match the image: outlined/border) */}
        <div className="mt-10 flex justify-center">
          <Link
            href="/locations"
            className="
              border border-gray-300 text-gray-700 font-medium py-2 px-8 rounded-full
              hover:bg-gray-50 transition duration-150 shadow-sm text-sm
              inline-flex items-center justify-center
            "
          >
            See More
          </Link>
        </div>
      </div>
    </section>
  );
}
