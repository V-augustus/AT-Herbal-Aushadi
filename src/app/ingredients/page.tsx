// src/app/ingredients/page.tsx
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Key Ingredients | Body Fitness Natural Aushadi',
  description:
    '18+ Ayurvedic herbs including Harad, Bahera, Amla, Methi, Ajwain, Kali Mirch, Pipli, Saunf, Dalchini and more.',
};

const ingredients = [
  { name: 'Harad', benefit: 'Digestive health & detox' },
  { name: 'Bahera', benefit: 'Detoxification & immunity' },
  { name: 'Amla', benefit: 'Vitamin C & immunity boost' },
  { name: 'Methi Sauth', benefit: 'Metabolism & blood sugar' },
  { name: 'Ajwain', benefit: 'Digestion & gas relief' },
  { name: 'Kali Mirch', benefit: 'Fat burning & absorption' },
  { name: 'Pipli', benefit: 'Energy & respiratory health' },
  { name: 'Saunf', benefit: 'Appetite control & digestion' },
  { name: 'Dalchini', benefit: 'Blood sugar & metabolism' },
];

const extraBenefits = [
  { title: '100% HERBAL', desc: 'Only natural ayurvedic herbs' },
  { title: 'NO ADDED CHEMICALS', desc: 'Safe for regular use' },
  { title: '18+ EXTRA HERBS', desc: 'Powerful multi-herb formula' },
];

export default function IngredientsPage() {
  return (
    <div className="herbal-bg min-h-screen px-4 pt-4 pb-8">
      <div className="max-w-lg mx-auto">

        {/* Reference image */}
        <Image
          src="/images/ingriedients.png"
          alt="Key Ingredients for Body Fitness"
          width={500}
          height={500}
          className="w-full rounded-2xl mb-6"
          priority
        />

        <h2 className="text-center text-yellow-400 font-bold text-lg mb-4">
          KEY INGREDIENTS FOR BODY FITNESS
        </h2>

        {/* Ingredient grid */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {ingredients.map((ing) => (
            <div
              key={ing.name}
              className="bg-black/50 border border-green-800/50 rounded-xl p-3
                         flex flex-col items-center text-center"
            >
              <span className="text-white font-bold text-xs mb-1">{ing.name}</span>
              <span className="text-green-400 text-xs mt-0.5 leading-tight">{ing.benefit}</span>
            </div>
          ))}
        </div>

        {/* Extra benefits row */}
        <div className="grid grid-cols-3 gap-2 mb-5">
          {extraBenefits.map((b) => (
            <div
              key={b.title}
              className="bg-green-900/50 border border-green-700/40 rounded-xl p-3 text-center"
            >
              <div className="text-yellow-400 font-bold text-xs leading-tight">{b.title}</div>
              <div className="text-green-300 text-xs mt-0.5">{b.desc}</div>
            </div>
          ))}
        </div>

        {/* 18+ herbs banner */}
        <div className="bg-green-900/60 rounded-xl p-4 text-center mb-5">
          <div className="text-yellow-400 font-bold text-sm mb-2">
            18+ EXTRA HERBS PATTERN FORMULA
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {[
              'Boosts Metabolism',
              'Improves Digestion',
              'Controls Appetite',
              'Detoxifies Body',
              'Increases Energy',
              'Supports Weight Loss',
            ].map((tag) => (
              <span
                key={tag}
                className="bg-green-800/60 text-green-200 text-xs px-2.5 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="text-center text-yellow-400 text-sm font-bold mb-4">
          NATURAL CARE | BETTER YOU
        </div>

        <Link href="/cart">
          <button className="btn-gold w-full py-3">ORDER NOW — ₹1,499</button>
        </Link>
      </div>
    </div>
  );
}