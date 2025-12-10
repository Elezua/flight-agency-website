// components/TestimonialSection.tsx
"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import type { ReactElement } from "react";

interface Testimonial {
  id: string;
  name: string;
  role: string;
  image: string;
  quote: string;
}

interface TestimonialSectionProps {
  testimonials: Testimonial[];
}

export default function TestimonialSection({ testimonials }: TestimonialSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const startX = useRef(0);
  const currentX = useRef(0);

  if (testimonials.length < 3) {
    return (
      <section className="py-12 bg-white text-center text-gray-500">
        <p>Not enough testimonials to render the carousel.</p>
      </section>
    );
  }

  const totalTestimonials = testimonials.length;

  // Desktop: 3-card logic
  const prevIndex = (currentIndex - 1 + totalTestimonials) % totalTestimonials;
  const nextIndex = (currentIndex + 1) % totalTestimonials;

  // Mobile: single-card logic
  const goToSlide = (index: number) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex(index);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const handlePrev = () => {
    if (isMobile) {
      const prev = (currentIndex - 1 + totalTestimonials) % totalTestimonials;
      goToSlide(prev);
    } else {
      const prev = (currentIndex - 1 + totalTestimonials) % totalTestimonials;
      setCurrentIndex(prev);
    }
  };

  const handleNext = () => {
    if (isMobile) {
      const next = (currentIndex + 1) % totalTestimonials;
      goToSlide(next);
    } else {
      const next = (currentIndex + 1) % totalTestimonials;
      setCurrentIndex(next);
    }
  };

  // Touch handlers for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    startX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    currentX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!isMobile) return;
    const diff = startX.current - currentX.current;
    if (Math.abs(diff) > 50) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
  };

  // Detect mobile
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <section className="py-12 bg-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-blue-800 mb-8">What Our Clients Say About Us</h2>

        <div className="relative">
          <div
            className="bg-blue-600 rounded-2xl p-8 md:p-12 shadow-lg overflow-hidden"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {/* Decorative Quotes */}
            <div className="absolute top-4 left-8 text-6xl text-blue-300 opacity-30">“</div>
            <div className="absolute bottom-4 right-8 text-6xl text-blue-300 opacity-30">”</div>

            {/* Arrows (Always Visible) */}
            <button
              onClick={handlePrev}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full w-10 h-10 flex items-center justify-center shadow-md hover:bg-gray-100 transition z-20"
              aria-label="Previous testimonial"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full w-10 h-10 flex items-center justify-center shadow-md hover:bg-gray-100 transition z-20"
              aria-label="Next testimonial"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* DESKTOP: 3-Card Asymmetrical Layout */}
            {!isMobile && (
              <div className="flex justify-center gap-6 relative pt-16 pb-8">
                {/* Previous Card */}
                <div className="relative w-[280px] h-[320px] flex-shrink-0">
                  <div className="bg-white rounded-xl shadow-md p-6 pt-12 relative">
                    <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 w-24 h-24 rounded-full overflow-hidden border-4 border-yellow-400">
                      <Image
                        src={testimonials[prevIndex].image}
                        alt={testimonials[prevIndex].name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <h3 className="text-sm font-semibold text-gray-800 mt-8">{testimonials[prevIndex].name}</h3>
                    <p className="text-xs text-gray-600">{testimonials[prevIndex].role}</p>
                    <p className="text-sm text-gray-600 mt-4 leading-relaxed line-clamp-5">
                      "{testimonials[prevIndex].quote}"
                    </p>
                  </div>
                </div>

                {/* Current Card (Center) */}
                <div className="relative w-[360px] h-[400px] flex-shrink-0 z-10">
                  <div className="bg-white rounded-xl shadow-xl p-8 pt-16 relative">
                    <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 w-32 h-32 rounded-full overflow-hidden border-4 border-yellow-400">
                      <Image
                        src={testimonials[currentIndex].image}
                        alt={testimonials[currentIndex].name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <h3 className="text-lg font-bold text-gray-800 mt-10">{testimonials[currentIndex].name}</h3>
                    <p className="text-sm text-gray-600">{testimonials[currentIndex].role}</p>
                    <p className="text-base text-gray-600 mt-4 leading-relaxed">
                      "{testimonials[currentIndex].quote}"
                    </p>
                  </div>
                </div>

                {/* Next Card */}
                <div className="relative w-[280px] h-[320px] flex-shrink-0">
                  <div className="bg-white rounded-xl shadow-md p-6 pt-12 relative">
                    <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 w-24 h-24 rounded-full overflow-hidden border-4 border-yellow-400">
                      <Image
                        src={testimonials[nextIndex].image}
                        alt={testimonials[nextIndex].name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <h3 className="text-sm font-semibold text-gray-800 mt-8">{testimonials[nextIndex].name}</h3>
                    <p className="text-xs text-gray-600">{testimonials[nextIndex].role}</p>
                    <p className="text-sm text-gray-600 mt-4 leading-relaxed line-clamp-5">
                      "{testimonials[nextIndex].quote}"
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* MOBILE: Single Card with Animation */}
            {isMobile && (
              <div className="relative overflow-hidden pt-16 pb-8">
                <div
                  className="flex transition-transform duration-500 ease-in-out"
                  style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                >
                  {testimonials.map((testimonial, index) => (
                    <div key={testimonial.id} className="w-full flex-shrink-0 px-2">
                      <div
                        className="bg-white rounded-xl shadow-md p-6 relative mx-auto"
                        style={{
                          width: '90vw',
                          maxWidth: '360px',
                          minHeight: '280px',
                        }}
                      >
                        <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 w-24 h-24 rounded-full overflow-hidden border-4 border-yellow-400">
                          <Image
                            src={testimonial.image}
                            alt={testimonial.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <h3 className="text-base font-bold text-gray-800 mt-12">
                          {testimonial.name}
                        </h3>
                        <p className="text-xs text-gray-600">{testimonial.role}</p>
                        <p className="text-sm text-gray-600 mt-3 leading-relaxed">
                          "{testimonial.quote}"
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Mobile Indicators */}
                <div className="flex justify-center mt-6 space-x-2">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => goToSlide(i)}
                      className={`w-2 h-2 rounded-full transition ${
                        i === currentIndex ? "bg-white" : "bg-blue-300"
                      }`}
                      aria-label={`Go to slide ${i + 1}`}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}