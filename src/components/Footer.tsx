// components/Footer.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactElement } from "react";

// 🔹 Define footer link structure
interface FooterLink {
  name: string;
  href: string;
}

// 🔹 Define social link structure
interface SocialLink {
  platform: "twitter" | "instagram" | "tiktok" | "facebook";
  handle: string;
  href: string;
}

// 🔹 Define props for the component
interface FooterProps {
  topPages: FooterLink[];
  quickLinks: FooterLink[];
  companyLinks: FooterLink[];
  socialLinks: SocialLink[];
  logoSrc: string;
  logoAlt: string;
}

export default function Footer({
  topPages,
  quickLinks,
  companyLinks,
  socialLinks,
  logoSrc,
  logoAlt,
}: FooterProps) {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: Top Pages */}
          <div>
            <h3 className="text-sm font-bold text-blue-800 mb-4">Top pages</h3>
            <ul className="space-y-2">
              {topPages.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-600 hover:text-blue-600 transition"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-sm font-bold text-blue-800 mb-4">Quick links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-600 hover:text-blue-600 transition"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Company */}
          <div>
            <h3 className="text-sm font-bold text-blue-800 mb-4">Our company</h3>
            <ul className="space-y-2">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-600 hover:text-blue-600 transition"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Follow Us + Logo */}
          <div>
            <h3 className="text-sm font-bold text-blue-800 mb-4">Follow us</h3>
            <ul className="space-y-4">
              {socialLinks.map((social) => (
                <li key={social.platform} className="flex items-center space-x-2">
                  <span className="text-xl">
                    {social.platform === "twitter" && "X"}
                    {social.platform === "instagram" && "📸"}
                    {social.platform === "tiktok" && "🎵"}
                    {social.platform === "facebook" && "📘"}
                  </span>
                  <Link
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-600 hover:text-blue-600 transition"
                  >
                    {social.handle}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Logo */}
            <div className="mt-8">
              <Image
                src={logoSrc}
                alt={logoAlt}
                width={200}
                height={40}
                className="w-auto h-10 object-contain"
              />
            </div>
          </div>
        </div>

        {/* Bottom Border Line */}
        <div className="border-t border-gray-200 mt-8 pt-6 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Orbeka Travels & Tours Ltd. All rights reserved.
        </div>
      </div>
    </footer>
  );
}