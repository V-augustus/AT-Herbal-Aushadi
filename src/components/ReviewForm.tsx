'use client';
// src/components/ReviewForm.tsx
import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { submitReview } from '../lib/firestore';
import { uploadImage } from '../lib/uploadImage';
import toast from 'react-hot-toast';

export function ReviewForm({ onSubmitted }: { onSubmitted: () => void }) {
  const { user, userProfile } = useAuth();
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [beforeImage, setBeforeImage] = useState<File | null>(null);
  const [afterImage, setAfterImage] = useState<File | null>(null);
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
      const beforeUrl = beforeImage
        ? await uploadImage(beforeImage, 'reviews/before')
        : undefined;
      const afterUrl = afterImage
        ? await uploadImage(afterImage, 'reviews/after')
        : undefined;

      await submitReview({
        userId: user.uid,
        userName: userProfile.name,
        rating,
        reviewText,
        beforeImageUrl: beforeUrl,
        afterImageUrl: afterUrl,
      });

      toast.success('Review submitted! It will appear after admin approval.');
      setReviewText('');
      setRating(5);
      setBeforeImage(null);
      setAfterImage(null);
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

      {/* Before/After images */}
      <div>
        <p className="text-green-300 text-sm mb-2">Before & After Photos (optional)</p>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <p className="text-gray-400 text-xs mb-1">Before Photo</p>
            <label
              className="flex flex-col items-center justify-center w-full border-2
                         border-dashed border-green-800 rounded-xl py-4 text-center
                         text-green-400 text-xs cursor-pointer hover:border-green-600 transition"
            >
              {beforeImage
                ? <span className="px-2">Uploaded: {beforeImage.name.slice(0, 12)}...</span>
                : <span>Tap to Upload</span>}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => setBeforeImage(e.target.files?.[0] || null)}
              />
            </label>
          </div>
          <div>
            <p className="text-gray-400 text-xs mb-1">After Photo</p>
            <label
              className="flex flex-col items-center justify-center w-full border-2
                         border-dashed border-green-800 rounded-xl py-4 text-center
                         text-green-400 text-xs cursor-pointer hover:border-green-600 transition"
            >
              {afterImage
                ? <span className="px-2">Uploaded: {afterImage.name.slice(0, 12)}...</span>
                : <span>Tap to Upload</span>}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => setAfterImage(e.target.files?.[0] || null)}
              />
            </label>
          </div>
        </div>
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