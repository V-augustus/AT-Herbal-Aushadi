// src/app/benefits/page.tsx
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Benefits | Body Fitness Natural Aushadi',
  description:
    '10 powerful benefits of Body Fitness Natural Aushadi — weight loss, digestion, energy, immunity and more. Made with 18+ Ayurvedic herbs.',
};

const benefits = [
  { num: 1,  label: 'Weight Loss Support', desc: 'Helps burn stubborn fat naturally' },
  { num: 2,  label: 'Appetite Control', desc: 'Reduces unnecessary cravings & hunger' },
  { num: 3,  label: 'Reduces Belly Fat', desc: 'Targets abdominal fat directly' },
  { num: 4,  label: 'Metabolism Booster', desc: 'Speeds up your natural metabolism' },
  { num: 5,  label: 'System Strong', desc: 'Strengthens your overall body system' },
  { num: 6,  label: 'Improves Digestion', desc: 'Relieves gas, acidity & bloating' },
  { num: 7,  label: 'Energy Booster', desc: 'Reduces weakness, all-day natural energy' },
  { num: 8,  label: 'Detoxifies Body', desc: 'Removes toxins naturally from within' },
  { num: 9,  label: 'Supports Immunity', desc: 'Builds and strengthens your immune system' },
  { num: 10, label: 'Improves Skin & Hair', desc: 'Natural glow and health from within' },
];

export default function BenefitsPage() {
  return (
    <div className="herbal-bg min-h-screen px-4 pt-4 pb-8">
      <div className="max-w-lg mx-auto">

        {/* Reference image */}
        <Image
          src="/images/benefits.png"
          alt="Body Fitness Natural Benefits"
          width={500}
          height={500}
          className="w-full rounded-2xl mb-6"
          priority
        />

        {/* Benefits list */}
        <div className="space-y-3">
          {benefits.map((b) => (
            <div
              key={b.label}
              className="flex items-center gap-4 bg-black/50 backdrop-blur-sm
                         border border-green-800/50 rounded-xl px-4 py-3"
            >
              <div
                className="w-12 h-12 rounded-full bg-green-800/60 border border-green-700/40
                            flex items-center justify-center text-white font-black text-sm flex-shrink-0"
              >
                {b.num}
              </div>
              <div>
                <div className="text-white font-bold text-sm">{b.label}</div>
                <div className="text-green-300 text-xs mt-0.5">{b.desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Tagline */}
        <div className="text-center mt-6 space-y-2">
          <div className="text-yellow-400 font-bold text-sm">
            100% HERBAL | NO ADDED CHEMICALS | NATURAL CARE
          </div>
          <Link href="/cart">
            <button className="btn-gold mt-3 px-10 py-3">ORDER NOW — ₹1,199</button>
          </Link>
        </div>
      </div>
    </div>
  );
}