'use client';
// src/components/ReviewForm.tsx
// Image upload removed — no Firebase Storage needed
import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { submitReview } from '../lib/firestore';
import toast from 'react-hot-toast';

export function ReviewForm({ onSubmitted }: { onSubmitted: () => void }) {
  const { user, userProfile } = useAuth();
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!user || !userProfile) {
      toast.error('Please login first');
      return;
    }
    if (!reviewText.trim()) {
      toast.error('Please write your review');
      return;
    }
    setLoading(true);
    try {
      await submitReview({
        userId: user.uid,
        userName: userProfile.name,
        rating,
        reviewText,
      });

      toast.success('Review submitted! Thank you for your feedback.');
      setReviewText('');
      setRating(5);
      onSubmitted();
    } catch {
      toast.error('Failed to submit. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-black/50 border border-green-800/40 rounded-2xl p-5 space-y-4">
      <h3 className="text-white font-bold text-lg">Share Your Experience</h3>

      {/* Star rating */}
      <div>
        <p className="text-green-300 text-sm mb-2">Your Rating *</p>
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onClick={() => setRating(star)}
              type="button"
              className={`text-3xl transition-transform hover:scale-110 ${
                star <= rating ? 'text-yellow-400' : 'text-gray-600'
              }`}
            >
              ★
            </button>
          ))}
        </div>
      </div>

      {/* Review text */}
      <div>
        <p className="text-green-300 text-sm mb-2">Your Review *</p>
        <textarea
          value={reviewText}
          onChange={(e) => setReviewText(e.target.value)}
          placeholder="How did this product help you? Share your transformation story..."
          className="input-field"
          rows={4}
        />
      </div>

      <button
        onClick={handleSubmit}
        disabled={loading}
        type="button"
        className="w-full bg-green-700 text-white font-bold py-3 rounded-xl
                   hover:bg-green-800 transition disabled:opacity-60"
      >
        {loading ? 'Submitting...' : 'Submit Review ✓'}
      </button>
    </div>
  );
}