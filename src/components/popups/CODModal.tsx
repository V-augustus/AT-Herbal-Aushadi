'use client';
// src/components/popups/CODModal.tsx
import { useState } from 'react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore/lite';
import { db } from '../../lib/firebase';
import { useAuth } from '../../hooks/useAuth';
import toast from 'react-hot-toast';
import { X } from 'lucide-react';

const ORIGINAL_PRICE = 2599;
const DISCOUNTED_PRICE = 1599;

export function CODModal({ onClose }: { onClose: () => void }) {
  const { userProfile } = useAuth();
  const [name, setName] = useState(userProfile?.name || '');
  const [phone, setPhone] = useState(userProfile?.phone || '');
  const [address, setAddress] = useState(userProfile?.address || '');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!name.trim() || !phone.trim() || !address.trim()) {
      toast.error('Please fill in all fields');
      return;
    }
    if (phone.length < 10) {
      toast.error('Enter a valid 10-digit mobile number');
      return;
    }
    setLoading(true);
    try {
      await addDoc(collection(db, 'orders'), {
        customerName: name,
        phone,
        address,
        amount: DISCOUNTED_PRICE,
        paymentMethod: 'COD',
        paymentStatus: 'pending',
        orderStatus: 'placed',
        leadType: 'cod',
        createdAt: serverTimestamp(),
      });

      await addDoc(collection(db, 'leads'), {
        name,
        phone,
        address,
        leadType: 'cod_request',
        contacted: false,
        createdAt: serverTimestamp(),
      });

      toast.success('COD order placed! Our team will call you to confirm.');
      onClose();
    } catch {
      toast.error('Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4">
      <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-2xl">

        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-lg text-green-800">Cash on Delivery</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={20} />
          </button>
        </div>

        <div className="space-y-3">
          <div>
            <label className="text-gray-600 text-xs font-medium block mb-1">Full Name *</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              className="input-field"
            />
          </div>

          <div>
            <label className="text-gray-600 text-xs font-medium block mb-1">Mobile Number *</label>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
              placeholder="10-digit mobile number"
              type="tel"
              inputMode="numeric"
              className="input-field"
            />
          </div>

          <div>
            <label className="text-gray-600 text-xs font-medium block mb-1">Delivery Address *</label>
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Full address with pincode"
              className="input-field"
              rows={3}
            />
          </div>

          {/* Order summary */}
          <div className="bg-green-50 rounded-xl p-3 border border-green-100">
            <div className="text-xs text-gray-600 font-medium mb-1">Order Summary</div>
            <div className="text-sm text-gray-700">Body Fitness Natural Aushadi</div>
            <div className="flex items-center gap-2 mt-1">
              <span className="line-through text-gray-400 text-xs">MRP ₹{ORIGINAL_PRICE}</span>
              <span className="text-green-700 font-black text-lg">₹{DISCOUNTED_PRICE}</span>
              <span className="text-green-600 text-xs bg-green-100 px-1.5 py-0.5 rounded-full font-semibold">
                Save ₹{ORIGINAL_PRICE - DISCOUNTED_PRICE}
              </span>
            </div>
            <div className="text-xs text-gray-500 mt-1">Free delivery | Pan India</div>
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full bg-green-700 text-white font-bold py-3 rounded-xl
                       hover:bg-green-800 transition disabled:opacity-60"
          >
            {loading ? 'Placing Order...' : '✓ Confirm COD Order — ₹1,599'}
          </button>

          <p className="text-xs text-gray-400 text-center">
            Our team will call you within 24 hours to confirm delivery.
          </p>
        </div>
      </div>
    </div>
  );
}