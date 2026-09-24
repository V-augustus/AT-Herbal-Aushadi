// src/app/page.tsx
import Link from 'next/link';
import Image from 'next/image';
import { ReviewCard } from '@/components/ui/ReviewCard';

// ── Data for mobile scroll sections ──────────────────────────────────────────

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

const ingredients = [
  { name: 'Harad',      benefit: 'Digestive health & detox' },
  { name: 'Bahera',     benefit: 'Detoxification & immunity' },
  { name: 'Amla',       benefit: 'Vitamin C & immunity boost' },
  { name: 'Methi Sauth',benefit: 'Metabolism & blood sugar' },
  { name: 'Ajwain',     benefit: 'Digestion & gas relief' },
  { name: 'Kali Mirch', benefit: 'Fat burning & absorption' },
  { name: 'Pipli',      benefit: 'Energy & respiratory health' },
  { name: 'Saunf',      benefit: 'Appetite control & digestion' },
  { name: 'Dalchini',   benefit: 'Blood sugar & metabolism' },
];

const SAMPLE_REVIEWS = [
  { id: '1', userName: 'Priya Sharma',  rating: 5, reviewText: 'Maine 2 mahine se ye aushadi le rahi hoon aur mera weight 8 kg kam ho gaya. Pet bhi theek rehta hai aur energy bhi bahut achhi hai. 100% natural product hai, koi side effect nahi. Bahut khush hoon! 🌿' },
  { id: '2', userName: 'Ramesh Patel',  rating: 5, reviewText: 'Mere doctor ne weight loss ke liye suggest kiya tha, 45 din mein 6 kg weight gaya. Taste bhi theek hai aur digestion bohot better ho gayi. Recommend karunga!' },
  { id: '3', userName: 'Sunita Devi',   rating: 5, reviewText: 'Pehle bahut weak feel hoti thi, ab energy level bahut badhiya hai. 3 months mein 10 kg weight kaam hua. Ghar mein sab use karte hain ab. ❤️' },
  { id: '4', userName: 'Ajay Verma',    rating: 5, reviewText: 'Mai gym bhi karta tha lekin weight nahi ghata tha. Ye aushadi shuru ki to 6 hafte mein 7 kg gaye. Bhookh bhi control hoti hai. Bahut badhiya product hai.' },
  { id: '5', userName: 'Meena Rajput',  rating: 4, reviewText: 'Weight loss ke saath saath skin bhi glowing ho gayi hai. 2 months use kiya, 5 kg weight kam hua. Result pakka aata hai. Packaging bhi achi thi.' },
  { id: '6', userName: 'Vinod Kumar',   rating: 5, reviewText: 'Meri wife ne recommend kiya tha. 50 din mein 8 kg weight gaya. Acidity bhi kam ho gayi. Poora family use kar raha hai. Delivery bhi fast thi!' },
];

const steps = [
  { step: 1, title: 'Morning Dose',    desc: 'Take 1 spoon after breakfast with warm water or milk.',                                        time: 'After Breakfast' },
  { step: 2, title: 'Evening Dose',    desc: 'Take 1 spoon after dinner with warm water or milk.',                                          time: 'After Dinner' },
  { step: 3, title: 'Follow a Diet',   desc: 'Maintain a healthy diet and avoid junk food, oily meals and sugary drinks for best results.', time: 'Daily' },
  { step: 4, title: 'Stay Active',     desc: 'Light exercise like a 30-min walk daily helps speed up results significantly.',           time: 'Daily' },
  { step: 5, title: 'Complete 90 Days',desc: 'Use consistently for the full 90-day course without any gaps for best results.',          time: '90 Days Course' },
];

// ─────────────────────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <div className="w-full overflow-x-hidden">
      {/* ── Hero Section — fits exactly between Navbar & bottom bar to prevent vertical overflow ── */}
      <section
        className="relative w-full overflow-hidden"
        style={{ height: 'calc(100dvh - 168px)' }}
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

        {/* ORDER NOW CTA — placed near the bottom of the hero section */}
        <div className="absolute bottom-4 md:bottom-8 left-0 right-0 z-20 flex justify-center px-6">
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
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          Mobile-only scrollable sections (hidden on md+ screens)
          Order: Benefits → Ingredients → Reviews → How To Use
      ══════════════════════════════════════════════════════════════════════ */}
      <div className="md:hidden">

        {/* ── Benefits ─────────────────────────────────────────────────────── */}
        <section id="mobile-benefits" className="herbal-bg px-4 pt-8 pb-10">
          <div className="max-w-lg mx-auto">
            <Image
              src="/images/benefits.png"
              alt="Body Fitness Natural Benefits"
              width={500}
              height={500}
              className="w-full rounded-2xl mb-6"
            />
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
            <div className="text-center mt-6 space-y-2">
              <div className="text-yellow-400 font-bold text-sm">
                100% HERBAL | NO ADDED CHEMICALS | NATURAL CARE
              </div>
              <Link href="/cart">
                <button className="btn-gold mt-3 px-10 py-3">ORDER NOW — ₹1,199</button>
              </Link>
            </div>
          </div>
        </section>

        {/* ── Ingredients ──────────────────────────────────────────────────── */}
        <section id="mobile-ingredients" className="herbal-bg px-4 pt-8 pb-10">
          <div className="max-w-lg mx-auto">
            <Image
              src="/images/ingriedients.png"
              alt="Key Ingredients for Body Fitness"
              width={500}
              height={500}
              className="w-full rounded-2xl mb-6"
            />
            <h2 className="text-center text-yellow-400 font-bold text-lg mb-4">
              KEY INGREDIENTS FOR BODY FITNESS
            </h2>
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
            <div className="bg-green-900/60 rounded-xl p-4 text-center mb-5">
              <div className="text-yellow-400 font-bold text-sm mb-2">18+ EXTRA HERBS PATTERN FORMULA</div>
              <div className="flex flex-wrap justify-center gap-2">
                {[
                  'Boosts Metabolism','Improves Digestion','Controls Appetite',
                  'Detoxifies Body','Increases Energy','Supports Weight Loss',
                ].map((tag) => (
                  <span key={tag} className="bg-green-800/60 text-green-200 text-xs px-2.5 py-1 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <Link href="/cart">
              <button className="btn-gold w-full py-3">ORDER NOW — ₹1,199</button>
            </Link>
          </div>
        </section>

        {/* ── Reviews ──────────────────────────────────────────────────────── */}
        <section id="mobile-reviews" className="herbal-bg px-4 pt-8 pb-10">
          <div className="max-w-lg mx-auto">
            <div className="text-center mb-6">
              <div className="inline-block bg-green-800/80 text-white text-xs
                               px-4 py-1.5 rounded-full mb-3 border border-green-600/40">
                REAL PEOPLE. REAL RESULTS.
              </div>
              <h2 className="text-white text-3xl font-bold drop-shadow-lg">Customer Reviews</h2>
              <p className="text-green-300 italic mt-1 text-sm">Real Stories. Real Transformations.</p>
            </div>
            <div className="bg-black/50 border border-green-800/40 rounded-2xl p-4 mb-5 text-center">
              <div className="text-yellow-400 text-3xl font-black">4.9 ★</div>
              <div className="text-green-300 text-sm mt-1">Based on 500+ verified purchases</div>
              <div className="flex justify-center gap-0.5 mt-2">
                {[1,2,3,4,5].map(s => <span key={s} className="text-yellow-400 text-xl">★</span>)}
              </div>
            </div>
            <div className="space-y-4">
              {SAMPLE_REVIEWS.map((review) => (
                <ReviewCard key={review.id} {...review} />
              ))}
            </div>
          </div>
        </section>

        {/* ── How To Use ───────────────────────────────────────────────────── */}
        <section id="mobile-how-to-use" className="herbal-bg px-4 pt-8 pb-10">
          <div className="max-w-lg mx-auto">
            <div className="text-center mb-6">
              <h2 className="text-white text-2xl font-bold">How to Use</h2>
              <p className="text-green-400 text-sm mt-1">Simple steps for the best results</p>
              <div className="mt-3 inline-block bg-yellow-900/40 border border-yellow-600/30
                               rounded-full px-4 py-1.5 text-yellow-400 text-xs font-medium">
                1 Spoon Twice Daily with Water or Milk
              </div>
            </div>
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
            <div className="bg-yellow-900/30 border border-yellow-600/40 rounded-2xl p-5 mb-5">
              <h3 className="text-yellow-400 font-bold mb-3">Important Notes</h3>
              <ul className="text-green-200 text-sm space-y-2">
                <li className="flex gap-2"><span className="text-yellow-400">•</span> Drink at least 8 glasses of water throughout the day</li>
                <li className="flex gap-2"><span className="text-yellow-400">•</span> Results improve with proper diet &amp; exercise</li>
                <li className="flex gap-2"><span className="text-yellow-400">•</span> Do not skip doses — consistency is key</li>
                <li className="flex gap-2"><span className="text-yellow-400">•</span> Consult your doctor if you have any existing medical condition</li>
              </ul>
            </div>
            <Link href="/cart">
              <button className="btn-gold w-full py-4 text-base">Order Now — ₹1,199</button>
            </Link>
            <p className="text-center text-green-400 text-xs mt-3">
              Free shipping | Pan India delivery | COD available
            </p>
          </div>
        </section>

      </div>
    </div>
  );
}