// app/page.tsx
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import BrandFeatures from "@/components/BrandFeatures";
import ServicesSection from "@/components/ServicesSection";
import TourPackagesSection from "@/components/TourPackagesSection";
import TopLocationsSection from "@/components/TopLocationsSection";
import TestimonialSection from "@/components/TestimonialSection";
import AccessHubSection from "@/components/AccessHubSection";
import Footer from "@/components/Footer";


// 🔹 Define services with TypeScript
const services = [
  {
    id: "visa-logistic",
    title: "Visa Logistic Services",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. Sed dignissim, metus nec fringilla accumsan, risus sem sollicitudin lacus, ut interdum tellus elit sed risus. Maecenas eget condimentum velit, sit amet feugiat lectus. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Praesent auctor purus luctus enim egestas, ac scelerisque ante pulvinar. Donec ut rhoncus ex. Suspendisse ac rhoncus nisl, eu tempor urna. Curabitur vel bibendum lorem. Morbi convallis convallis diam sit amet lacinia. Aliquam in elementum tellus.",
    image: "/images/service-visa.png", // Replace with your actual image
  },
  {
    id: "hotel-bookings",
    title: "Hotel bookings",
    description: "Book your dream hotel with us. We offer luxury, budget, and family-friendly options across the globe. Our partners ensure seamless check-in, best rates, and personalized experiences.",
    image: "/images/service-hotel.png",
  },
  {
    id: "tour-booking",
    title: "Tour booking",
    description: "Explore the world with curated tours designed for every traveler. From adventure treks to cultural city walks, we’ve got you covered.",
    image: "/images/service-tour.png",
  },
  {
    id: "relocation-services",
    title: "Relocation services",
    description: "Moving abroad? Let us handle everything — from visa assistance to finding your new home. Stress-free relocation starts here.",
    image: "/images/service-relocation.png",
  },
  {
    id: "study-abroad",
    title: "Study abroad",
    description: "Start your global education journey with us. We help you choose the right program, apply to universities, and prepare for life abroad.",
    image: "/images/service-study.png",
  },
];

// 🔹 Define tour packages with TypeScript
const tourPackages = [
  {
    id: "dubai-1",
    title: "Holiday Tour Away Your Life",
    location: "Dubai",
    price: "$999,000",
    image: "/images/tour-dubai.png", // Replace with your actual image
    description: "Explore the mountains and not evident hills of Dubai and the UAE in the long awaited.",
    buttonText: "Explore",
  },
  {
    id: "london-1",
    title: "Holiday Tour Away Your Life",
    location: "London",
    price: "$999,000",
    image: "/images/tour-london.png",
    description: "Discover the historic landmarks and modern skyline of London with our curated experience.",
    buttonText: "Explore",
  },
  {
    id: "new-york-1",
    title: "Holiday Tour Away Your Life",
    location: "New York",
    price: "$999,000",
    image: "/images/tour-newyork.png",
    description: "Experience the energy of New York City — from Broadway to Central Park and beyond.",
    buttonText: "Explore",
  },
  {
    id: "Dubai",
    title: "Holiday Tour Away Your Life",
    location: "Dubai",
    price: "$999,000",
    image: "/images/tour-canada.png",
    description: "Explore the mountains and not evident hills of Dubai and the UAE in the long awaited.",
    buttonText: "Explore",
  },
  {
    id: "germany",
    title: "Holiday Tour Away Your Life",
    location: "Germany",
    price: "$999,000",
    image: "/images/tour-germany.png",
    description: "Discover the historic landmarks and modern skyline of London with our curated experience.",
    buttonText: "Explore",
  },
  {
    id: "Japan",
    title: "Holiday Tour Away Your Life",
    location: "Japan",
    price: "$999,000",
    image: "/images/tour-japan.png",
    description: "Experience the energy of New York City — from Broadway to Central Park and beyond.",
    buttonText: "Explore",
  },
  {
    id: "France",
    title: "Holiday Tour Away Your Life",
    location: "France",
    price: "$999,000",
    image: "/images/tour-france.png",
    description: "Experience the energy of New York City — from Broadway to Central Park and beyond.",
    buttonText: "Explore",
  },
  {
    id: "sweden",
    title: "Holiday Tour Away Your Life",
    location: "Sweden",
    price: "$999,000",
    image: "/images/tour-sweden.png",
    description: "Experience the energy of New York City — from Broadway to Central Park and beyond.",
    buttonText: "Explore",
  },
];

// 🔹 Define top locations with TypeScript
const topLocations = [
  {
    id: "dubai",
    name: "Dubai, UAE",
    image: "/images/location-dubai.png",
  },
  {
    id: "paris",
    name: "Paris, France",
    image: "/images/location-paris.png",
  },
  {
    id: "berlin",
    name: "Berlin, Germany",
    image: "/images/location-berlin.png",
  },
  {
    id: "amsterdam",
    name: "Amsterdam, Netherlands",
    image: "/images/location-amsterdam.png",
  },
  {
    id: "beijing",
    name: "Beijing, China",
    image: "/images/location-beijing.png",
  },
  {
    id: "toronto",
    name: "Toronto, Canada",
    image: "/images/location-toronto.png",
  },
  {
    id: "new-york",
    name: "New York, USA",
    image: "/images/location-newyork.png",
  },
];

// 🔹 Define testimonials with TypeScript
const testimonials = [
  {
    id: "mathew-1",
    name: "Engr. Mathew Lawrence",
    role: "Masters Student and HOD",
    image: "/images/testimonial-mathew.png",
    quote: "My application process was smooth and easy to navigate. The support was exceptional and was the only reason I could finish the process. With so many online offers, that can leave you confused, Orbeka streamlines the process.",
  },
  {
    id: "sarah-1",
    name: "Sarah Johnson",
    role: "Travel Blogger",
    image: "/images/testimonial-sarah.png",
    quote: "I’ve used dozens of travel agencies, but none matched the professionalism and care I received here. From visa help to hotel bookings, everything was handled seamlessly.",
  },
  {
    id: "james-1",
    name: "James Wilson",
    role: "Business Traveler",
    image: "/images/testimonial-james.png",
    quote: "The team went above and beyond to ensure my business trip was stress-free. Highly recommend for anyone needing reliable, fast, and personalized service.",
  },
  {
    id: "emily-1",
    name: "Emily Chen",
    role: "Study Abroad Coordinator",
    image: "/images/testimonial-emily.png",
    quote: "Their student services are unmatched. They helped me secure housing, visas, and even local contacts. A true partner in education abroad.",
  },
  {
    id: "grace-1",
    name: "Grace Chen",
    role: "Study Abroad Coordinator",
    image: "/images/testimonial-grace.png",
    quote: "Their student services are unmatched. They helped me secure housing, visas, and even local contacts. A true partner in education abroad.",
  },
];

const footerData = {
  topPages: [
    { name: "Application page", href: "/application" },
    { name: "My account", href: "/account" },
    { name: "My dashboard", href: "/dashboard" },
    { name: "About US visa", href: "/about-visa" },
    { name: "Holiday tours", href: "/tours" },
  ],
  quickLinks: [
    { name: "Contact us", href: "/contact" },
    { name: "Our location", href: "/location" },
    { name: "Support team", href: "/support" },
    { name: "Newsletter", href: "/newsletter" },
    { name: "Holiday tours", href: "/tours" },
  ],
  companyLinks: [
    { name: "Partnership", href: "/partnership" },
    { name: "Career", href: "/career" },
    { name: "Certifications", href: "/certifications" },
    { name: "About us", href: "/about" },
  ],
  socialLinks: [
    { platform: "twitter", handle: "@orbeaktravel and tours", href: "https://twitter.com/orbeaktravel" },
    { platform: "instagram", handle: "@orbeaktravel and tours", href: "https://instagram.com/orbeaktravel" },
    { platform: "tiktok", handle: "@orbeaktravel and tours", href: "https://tiktok.com/@orbeaktravel" },
    { platform: "facebook", handle: "@orbeaktravel and tours", href: "https://facebook.com/orbeaktravel" },
  ],
  logoSrc: "/images/logo.png",
  logoAlt: "Orbeka Travels & Tours Ltd.",
};


export default function HomePage() {
  return (
    <>
      <Navbar isLoggedIn={false} />
      <HeroSection />
      <BrandFeatures />
      <ServicesSection services={services} />
      <TourPackagesSection packages={tourPackages} />
      <TopLocationsSection locations={topLocations} />
      <TestimonialSection testimonials={testimonials} />
      <AccessHubSection
        image1="/images/hub-image1.png"
        image2="/images/hub-image2.png"
      />
       <Footer {...footerData} />
    </>
  );
}