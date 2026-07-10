'use client';
// src/app/reviews/page.tsx
import { useEffect, useState } from 'react';
import { getApprovedReviews } from '../../lib/firestore';
import { ReviewCard } from '../../components/ui/ReviewCard';
import { ReviewForm } from '../../components/ReviewForm';
import { useAuth } from '../../hooks/useAuth';
import type { Review } from '../../types';

export default function ReviewsPage() {
  const { user } = useAuth();
  const [reviews, setReviews] = useState<(Review & { id: string })[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  const loadReviews = async () => {
    setLoading(true);
    const data = await getApprovedReviews();
    setReviews(data as (Review & { id: string })[]);
    setLoading(false);
  };

  useEffect(() => { loadReviews(); }, []);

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

        {/* Add review button */}
        {user && !showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="btn-gold w-full py-3 text-sm mb-5"
          >
            + Share Your Transformation Story
          </button>
        )}

        {!user && (
          <div className="bg-black/40 border border-green-800/40 rounded-xl p-3 text-center
                           text-green-300 text-sm mb-5">
            Please register/login to share your review
          </div>
        )}

        {/* Review form */}
        {showForm && (
          <div className="mb-5">
            <ReviewForm onSubmitted={() => { setShowForm(false); loadReviews(); }} />
          </div>
        )}

        {/* Reviews list */}
        {loading ? (
          <div className="text-center text-white py-8">Loading reviews...</div>
        ) : reviews.length === 0 ? (
          <div className="text-center py-8">
            <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-yellow-800/40 border border-yellow-700/40 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-yellow-400"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            </div>
            <p className="text-white font-bold">Be the first to share your story!</p>
            <p className="text-green-300 text-sm mt-1">Help others by sharing your transformation</p>
          </div>
        ) : (
          <div className="space-y-4">
            {reviews.map((review) => (
              <ReviewCard key={review.id} {...review} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}