'use client';
// src/app/about/page.tsx
import Image from 'next/image';

export default function AboutPage() {
  return (
    <div className="herbal-bg min-h-screen px-4 pt-4 pb-24">
      <div className="max-w-lg mx-auto space-y-6">

        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-white text-2xl font-bold">About Us</h1>
          <p className="text-green-300 text-sm mt-2 leading-relaxed">
            Rooted in Ayurveda. Committed to your wellness.
          </p>
        </div>

        {/* Logo / Brand */}
        <div className="flex justify-center">
          <Image
            src="/images/logo.jpg"
            alt="Body Fitness Natural logo"
            width={96}
            height={96}
            className="rounded-2xl object-contain border border-green-700/40"
          />
        </div>

        {/* Brand Story */}
        <div className="bg-black/40 border border-green-800/40 rounded-2xl p-5">
          <p className="text-yellow-400 font-bold text-sm mb-2">Our Story</p>
          <p className="text-green-300 text-xs leading-relaxed">
            Body Fitness Natural was born from a simple belief — that nature holds the most powerful
            solutions for the human body. We blend 18 time-tested Ayurvedic herbs into a single,
            potent formula designed to support healthy weight management, metabolism, and overall
            well-being — without any added chemicals or synthetic fillers.
          </p>
        </div>

        {/* Mission */}
        <div className="bg-black/40 border border-green-800/40 rounded-2xl p-5">
          <p className="text-yellow-400 font-bold text-sm mb-2">Our Mission</p>
          <p className="text-green-300 text-xs leading-relaxed">
            To make genuine Ayurvedic wellness accessible to every household in India. We are
            committed to transparency, quality, and honesty — from our ingredients to our pricing.
          </p>
        </div>

        {/* Key Facts */}
        <div className="bg-black/40 border border-green-800/40 rounded-2xl p-5">
          <p className="text-yellow-400 font-bold text-sm mb-3">Why Choose Us?</p>
          <div className="space-y-2 text-green-300 text-xs">
            <div className="flex gap-2 items-start">
              <span className="text-yellow-400 font-bold shrink-0">—</span>
              <span>100% Herbal — 18 Ayurvedic herbs, no synthetic additives</span>
            </div>
            <div className="flex gap-2 items-start">
              <span className="text-yellow-400 font-bold shrink-0">—</span>
              <span>No added chemicals, preservatives, or artificial flavours</span>
            </div>
            <div className="flex gap-2 items-start">
              <span className="text-yellow-400 font-bold shrink-0">—</span>
              <span>Formulated by Ayurvedic practitioners with decades of experience</span>
            </div>
            <div className="flex gap-2 items-start">
              <span className="text-yellow-400 font-bold shrink-0">—</span>
              <span>Trusted by customers across India</span>
            </div>
            <div className="flex gap-2 items-start">
              <span className="text-yellow-400 font-bold shrink-0">—</span>
              <span>Cash on Delivery available — zero risk to you</span>
            </div>
          </div>
        </div>

        {/* Contact teaser */}
        <div className="bg-green-900/30 border border-green-700/30 rounded-xl p-4 text-green-300 text-xs text-center leading-relaxed">
          Have questions? Visit our{' '}
          <a href="/contact" className="text-yellow-400 underline font-semibold">
            Contact page
          </a>{' '}
          or reach us on WhatsApp — we&apos;re happy to help.
        </div>

      </div>
    </div>
  );
}