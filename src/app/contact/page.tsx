// src/app/contact/page.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us | Body Fitness Natural',
  description:
    'Contact Body Fitness Natural. Call: +91 88890 67965. Email: bodyfitness7290@gmail.com',
};

export default function ContactPage() {
  return (
    <div className="herbal-bg min-h-screen px-4 pt-4 pb-8">
      <div className="max-w-lg mx-auto">

        <div className="text-center mb-6">
          <h1 className="text-white text-2xl font-bold">Contact Us</h1>
          <p className="text-green-400 text-sm mt-1">We&apos;re here to help you</p>
        </div>

        <div className="space-y-4">

          {/* Phone */}
          <div className="bg-black/50 border border-green-800/50 rounded-2xl p-5">
            <h2 className="text-yellow-400 font-bold text-base mb-4">Call Us</h2>
            <a
              href="tel:+918889067965"
              className="flex items-center justify-between bg-green-900/40 border
                         border-green-700/40 rounded-xl px-4 py-3 hover:bg-green-800/40 transition"
            >
              <span className="text-white font-mono text-sm">+91 88890 67965</span>
              <span className="text-green-400 text-xs">Tap to Call →</span>
            </a>
            <p className="text-green-400 text-xs mt-3">
              Available: Monday–Saturday, 9 AM – 7 PM
            </p>
          </div>

          {/* Email */}
          <div className="bg-black/50 border border-green-800/50 rounded-2xl p-5">
            <h2 className="text-yellow-400 font-bold text-base mb-3">Email Us</h2>
            <a
              href="mailto:bodyfitness7290@gmail.com"
              className="flex items-center justify-between bg-green-900/40 border
                         border-green-700/40 rounded-xl px-4 py-3 hover:bg-green-800/40 transition"
            >
              <span className="text-white text-sm">bodyfitness7290@gmail.com</span>
              <span className="text-green-400 text-xs">Tap →</span>
            </a>
          </div>

          {/* WhatsApp */}
          <div className="bg-black/50 border border-green-800/50 rounded-2xl p-5">
            <h2 className="text-yellow-400 font-bold text-base mb-3">WhatsApp</h2>
            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '918889067965'}?text=Hello!%20I%20have%20a%20query%20about%20Body%20Fitness%20Natural%20Aushadi.`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between bg-green-900/40 border
                         border-green-700/40 rounded-xl px-4 py-3 hover:bg-green-800/40 transition"
            >
              <span className="text-white text-sm">Chat on WhatsApp</span>
              <span className="text-green-500 text-xs">Open WhatsApp →</span>
            </a>
          </div>

          {/* Note */}
          <div className="bg-green-900/20 border border-green-800/30 rounded-xl p-4">
            <p className="text-green-300 text-xs leading-relaxed text-center">
              For order-related queries, please keep your order details ready.<br />
              For product queries, our team is happy to guide you.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}