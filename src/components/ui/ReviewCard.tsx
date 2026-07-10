'use client';
// src/components/ui/ReviewCard.tsx
import Image from 'next/image';

interface ReviewCardProps {
  id?: string;
  userName: string;
  rating: number;
  reviewText: string;
  beforeImageUrl?: string;
  afterImageUrl?: string;
  isAdmin?: boolean;
  onDelete?: (id: string) => void;
  onApprove?: (id: string) => void;
  status?: string;
}

export function ReviewCard({
  id,
  userName,
  rating,
  reviewText,
  beforeImageUrl,
  afterImageUrl,
  isAdmin,
  onDelete,
  onApprove,
  status,
}: ReviewCardProps) {
  return (
    <div className="bg-black/50 border border-green-800/40 rounded-2xl p-4 space-y-3">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="text-white font-bold text-sm">{userName}</div>
          <div className="flex gap-0.5 mt-0.5">
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                className={`text-base ${star <= rating ? 'text-yellow-400' : 'text-gray-600'}`}
              >
                ★
              </span>
            ))}
          </div>
        </div>
        {isAdmin && status && (
          <span
            className={`text-xs px-2 py-0.5 rounded-full font-medium ${
              status === 'approved'
                ? 'bg-green-800 text-green-200'
                : status === 'pending'
                ? 'bg-yellow-800 text-yellow-200'
                : 'bg-red-900 text-red-200'
            }`}
          >
            {status}
          </span>
        )}
      </div>

      {/* Review text */}
      <p className="text-green-200 text-sm leading-relaxed">{reviewText}</p>

      {/* Before / After images */}
      {(beforeImageUrl || afterImageUrl) && (
        <div className="flex gap-2">
          {beforeImageUrl && (
            <div className="flex-1">
              <p className="text-xs text-gray-400 mb-1 font-medium">Before</p>
              <Image
                src={beforeImageUrl}
                alt="Before using product"
                width={150}
                height={150}
                className="w-full h-28 object-cover rounded-xl"
              />
            </div>
          )}
          {afterImageUrl && (
            <div className="flex-1">
              <p className="text-xs text-gray-400 mb-1 font-medium">After</p>
              <Image
                src={afterImageUrl}
                alt="After using product"
                width={150}
                height={150}
                className="w-full h-28 object-cover rounded-xl"
              />
            </div>
          )}
        </div>
      )}

      {/* Admin controls */}
      {isAdmin && id && (
        <div className="flex gap-2 pt-1 border-t border-green-900/40">
          {status === 'pending' && onApprove && (
            <button
              onClick={() => onApprove(id)}
              className="flex-1 bg-green-700 text-white text-xs py-2 rounded-lg font-bold hover:bg-green-600 transition"
            >
              ✓ Approve
            </button>
          )}
          {onDelete && (
            <button
              onClick={() => onDelete(id)}
              className="flex-1 bg-red-800 text-white text-xs py-2 rounded-lg font-bold hover:bg-red-700 transition"
            >
              Delete
            </button>
          )}
        </div>
      )}
    </div>
  );
}