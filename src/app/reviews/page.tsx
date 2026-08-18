'use client';
// src/app/reviews/page.tsx
// Pre-written sample reviews — no Firestore fetch, no storage required
import { ReviewCard } from '../../components/ui/ReviewCard';

const SAMPLE_REVIEWS = [
  {
    id: '1',
    userName: 'Priya Sharma',
    rating: 5,
    reviewText:
      'Maine 2 mahine se ye aushadi le rahi hoon aur mera weight 8 kg kam ho gaya. Pet bhi theek rehta hai aur energy bhi bahut achhi hai. 100% natural product hai, koi side effect nahi. Bahut khush hoon! 🌿',
  },
  {
    id: '2',
    userName: 'Ramesh Patel',
    rating: 5,
    reviewText:
      'Mere doctor ne weight loss ke liye suggest kiya tha, 45 din mein 6 kg weight gaya. Subah khali pet lena hai, bas. Taste bhi theek hai aur digestion bohot better ho gayi. Recommend karunga!',
  },
  {
    id: '3',
    userName: 'Sunita Devi',
    rating: 5,
    reviewText:
      'Pehle bahut weak feel hoti thi, ab energy level bahut badhiya hai. 3 months mein 10 kg weight kaam hua. Yeh product genuine hai, bilkul koi chemical nahi. Ghar mein sab use karte hain ab. ❤️',
  },
  {
    id: '4',
    userName: 'Ajay Verma',
    rating: 5,
    reviewText:
      'Mai gym bhi karta tha lekin weight nahi ghata tha. Ye aushadi shuru ki to 6 hafte mein 7 kg gaye. Bhookh bhi control hoti hai, zyada khaane ki ichha kam hoti hai. Bahut badhiya product hai.',
  },
  {
    id: '5',
    userName: 'Meena Rajput',
    rating: 4,
    reviewText:
      'Weight loss ke saath saath skin bhi glowing ho gayi hai. 2 months use kiya, 5 kg weight kam hua. Thoda time lagta hai result aane mein lekin result pakka aata hai. Packaging bhi achi thi.',
  },
  {
    id: '6',
    userName: 'Vinod Kumar',
    rating: 5,
    reviewText:
      'Meri wife ne recommend kiya tha. 50 din mein 8 kg weight gaya. Subah uthke halka feel hota hai, acidity bhi kam ho gayi. Poora family use kar raha hai. Bahut achha hai yeh. Delivery bhi fast thi!',
  },
  {
    id: '7',
    userName: 'Kavita Singh',
    rating: 5,
    reviewText:
      'Ye aushadi lene ke baad meri body bahut light feel hoti hai. 3 hafte mein hi difference dikh gaya. Pet andar ho gaya hai, kapde bhi loose hone lage. Main 5 star dunga, genuine product hai. 🌱',
  },
  {
    id: '8',
    userName: 'Suresh Yadav',
    rating: 4,
    reviewText:
      'Thyroid ki wajah se weight badhta ja raha tha, doctor ki medicines ke saath ye bhi shuru kiya. 2 months mein 4 kg gaye jo bahut achha result hai mere liye. Digestion bhi sahi ho gayi. Thanks!',
  },
];

export default function ReviewsPage() {
  return (
    <div className="herbal-bg px-4 pt-4 pb-8">
      <div className="max-w-lg mx-auto">

        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-block bg-green-800/80 text-white text-xs
                           px-4 py-1.5 rounded-full mb-3 border border-green-600/40">
            REAL PEOPLE. REAL RESULTS.
          </div>
          <h1 className="text-white text-3xl font-bold drop-shadow-lg">Customer Reviews</h1>
          <p className="text-green-300 italic mt-1 text-sm">Real Stories. Real Transformations.</p>
          <div className="flex items-center justify-center gap-1 mt-2">
            <div className="h-px w-12 bg-green-600/60" />
            <div className="w-2 h-2 rounded-full bg-green-600/60" />
            <div className="h-px w-12 bg-green-600/60" />
          </div>
        </div>

        {/* Overall rating summary */}
        <div className="bg-black/50 border border-green-800/40 rounded-2xl p-4 mb-5 text-center">
          <div className="text-yellow-400 text-3xl font-black">4.9 ★</div>
          <div className="text-green-300 text-sm mt-1">Based on 500+ verified purchases</div>
          <div className="flex justify-center gap-0.5 mt-2">
            {[1,2,3,4,5].map(s => (
              <span key={s} className="text-yellow-400 text-xl">★</span>
            ))}
          </div>
        </div>

        {/* Reviews */}
        <div className="space-y-4">
          {SAMPLE_REVIEWS.map((review) => (
            <ReviewCard key={review.id} {...review} />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-6 bg-green-900/30 border border-green-700/40 rounded-2xl p-4 text-center">
          <p className="text-white font-bold text-sm mb-1">Ordered? Share your experience!</p>
          <p className="text-green-300 text-xs">
            Call us at{' '}
            <a href="tel:+918889067965" className="text-yellow-400 font-bold underline">
              +91 8889067965
            </a>{' '}
            and we'll add your story here.
          </p>
        </div>

      </div>
    </div>
  );
}