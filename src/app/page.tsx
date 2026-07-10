import Link from 'next/link';

export default function HomePage() {
  return (
    <main
      className="relative w-full overflow-x-hidden"
      style={{ height: '100dvh' }}
    >
      {/* Art-directed background image */}
      <picture className="absolute inset-0 w-full h-full">
        <source media="(min-width: 768px)" srcSet="/images/home-laptop.png" />
        <source media="(max-width: 767px)" srcSet="/images/home-mobile.png" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/home-mobile.png"
          alt="Body Fitness Natural – 18 Ayurvedic Herbs herbal weight loss product"
          className="w-full h-full object-cover object-top"
          fetchPriority="high"
        />
      </picture>

      {/* Subtle bottom gradient so CTA button pops */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/50 pointer-events-none" />

      {/* ── ORDER NOW CTA – pinned to bottom centre ── */}
      <div className="absolute bottom-8 left-0 right-0 z-20 flex justify-center px-6">
        <Link href="/cart" className="w-full max-w-[280px]">
          <button
            id="home-order-btn"
            className="w-full bg-gradient-to-r from-yellow-500 to-yellow-300 hover:from-yellow-400 hover:to-yellow-200 text-black font-extrabold rounded-full shadow-[0_0_24px_rgba(234,179,8,0.6)] transition-all hover:scale-105 active:scale-95 py-3"
            style={{ fontSize: 'clamp(0.9rem, 2.5vw, 1.2rem)' }}
          >
            ORDER NOW
          </button>
        </Link>
      </div>
    </main>
  );
}