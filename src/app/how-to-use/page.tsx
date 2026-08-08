// src/app/how-to-use/page.tsx
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'How to Use | Body Fitness Natural Aushadi',
  description:
    'Take 1 spoon twice daily — once in the morning and once in the evening after meals with warm milk. Best results in 90 days.',
};

const steps = [
  {
    step: 1,
    title: 'Morning Dose',
    desc: 'Take 1 spoon after breakfast with warm milk.',
    time: 'After Breakfast',
  },
  {
    step: 2,
    title: 'Evening Dose',
    desc: 'Take 1 spoon after dinner with warm milk.',
    time: 'After Dinner',
  },
  {
    step: 3,
    title: 'Follow a Diet',
    desc: 'Maintain a healthy diet and avoid junk food, oily meals and sugary drinks for best results.',
    time: 'Daily',
  },
  {
    step: 4,
    title: 'Stay Active',
    desc: 'Light exercise like a 30-min walk daily helps speed up results significantly.',
    time: 'Daily',
  },
  {
    step: 5,
    title: 'Complete 90 Days',
    desc: 'Use consistently for the full 90-day course without any gaps for best results.',
    time: '90 Days Course',
  },
];

export default function HowToUsePage() {
  return (
    <div className="herbal-bg min-h-screen px-4 pt-4 pb-8">
      <div className="max-w-lg mx-auto">

        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-white text-2xl font-bold">How to Use</h1>
          <p className="text-green-400 text-sm mt-1">Simple steps for the best results</p>
          <div className="mt-3 inline-block bg-yellow-900/40 border border-yellow-600/30
                           rounded-full px-4 py-1.5 text-yellow-400 text-xs font-medium">
            1 Spoon Twice Daily with Warm Milk
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-3 mb-6">
          {steps.map((s) => (
            <div
              key={s.step}
              className="flex gap-4 bg-black/50 border border-green-800/50 rounded-2xl p-4"
            >
              <div
                className="w-14 h-14 rounded-full bg-green-800/70 border border-green-700/40
                            flex items-center justify-center text-white font-black text-lg flex-shrink-0"
              >
                {s.step}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className="bg-yellow-500 text-black font-black text-xs
                               w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                  >
                    {s.step}
                  </span>
                  <span className="text-white font-bold text-sm">{s.title}</span>
                  <span className="text-green-500 text-xs ml-auto bg-green-900/50 px-2 py-0.5 rounded-full">
                    {s.time}
                  </span>
                </div>
                <p className="text-green-200 text-sm leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Important note */}
        <div className="bg-yellow-900/30 border border-yellow-600/40 rounded-2xl p-5 mb-5">
          <h3 className="text-yellow-400 font-bold mb-3">Important Notes</h3>
          <ul className="text-green-200 text-sm space-y-2">
            <li className="flex gap-2"><span className="text-yellow-400">•</span> Drink at least 8 glasses of water throughout the day</li>
            <li className="flex gap-2"><span className="text-yellow-400">•</span> This is a natural support product — results improve with proper diet & exercise</li>
            <li className="flex gap-2"><span className="text-yellow-400">•</span> Do not skip doses — consistency is key to results</li>
            <li className="flex gap-2"><span className="text-yellow-400">•</span> Consult your doctor if you have any existing medical condition</li>
            <li className="flex gap-2"><span className="text-yellow-400">•</span> For pregnant or breastfeeding women — please consult a doctor first</li>
          </ul>
        </div>

        {/* CTA */}
        <Link href="/cart">
          <button className="btn-gold w-full py-4 text-base">
            Order Now — ₹1,499
          </button>
        </Link>

        <p className="text-center text-green-400 text-xs mt-3">
          Free shipping | Pan India delivery | COD available
        </p>
      </div>
    </div>
  );
}