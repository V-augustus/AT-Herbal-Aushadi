'use client';
// src/app/cart/page.tsx
import { useState } from 'react';
import Image from 'next/image';
import { useAuth } from '../../hooks/useAuth';
import { saveOrder, validateCoupon, incrementCouponUsage } from '../../lib/firestore';
import { MortarLoader } from '../../components/ui/MortarLoader';
import { CODModal } from '../../components/popups/CODModal';
import toast from 'react-hot-toast';

declare global {
  interface Window {
    Razorpay: new (options: RazorpayOptions) => { open: () => void };
  }
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  handler: (response: { razorpay_payment_id: string; razorpay_order_id: string }) => void;
  prefill: { name: string; contact: string; email: string };
  theme: { color: string };
  modal: { ondismiss: () => void };
}

const ORIGINAL_PRICE = 2599;
const DISCOUNTED_PRICE = 1899;

export default function CartPage() {
  const { user, userProfile } = useAuth();
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponLoading, setCouponLoading] = useState(false);
  const [payLoading, setPayLoading] = useState(false);
  const [showCOD, setShowCOD] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const totalOriginal   = ORIGINAL_PRICE   * quantity;
  const totalDiscounted = DISCOUNTED_PRICE  * quantity;
  const finalPrice      = Math.round(totalDiscounted * (1 - discount / 100));

  const applyCoupon = async () => {
    if (!couponCode.trim()) return;
    setCouponLoading(true);
    const coupon = await validateCoupon(couponCode.trim().toUpperCase());
    setCouponLoading(false);
    if (!coupon) {
      toast.error('Invalid or expired coupon code');
      return;
    }
    setDiscount(coupon.discountPercent);
    setCouponApplied(true);
    toast.success(`Coupon applied! ${coupon.discountPercent}% off`);
  };

  const loadRazorpay = (): Promise<boolean> =>
    new Promise((resolve) => {
      if (window.Razorpay) return resolve(true);
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });

  const handleRazorpayPayment = async () => {
    if (!user) {
      toast.error('Please login first to place an order');
      return;
    }
    setPayLoading(true);

    try {
      const loaded = await loadRazorpay();
      if (!loaded) {
        toast.error('Payment gateway failed to load. Check your internet connection.');
        setPayLoading(false);
        return;
      }

      const res = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: finalPrice }),
      });

      if (!res.ok) throw new Error('Failed to create order');
      const data = await res.json();

      const options: RazorpayOptions = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!,
        amount: finalPrice * 100,
        currency: 'INR',
        name: 'Body Fitness Natural',
        description: 'Body Fitness Natural Aushadi',
        order_id: data.orderId,
        handler: async (response) => {
          await saveOrder({
            userId: user.uid,
            customerName: userProfile?.name || '',
            phone: userProfile?.phone || '',
            address: userProfile?.address || '',
            amount: finalPrice,
            paymentMethod: 'razorpay',
            paymentStatus: 'paid',
            razorpayOrderId: response.razorpay_order_id,
            couponCode: couponApplied ? couponCode.toUpperCase() : undefined,
            discountApplied: discount,
            orderStatus: 'placed',
          });

          if (couponApplied && couponCode) {
            await incrementCouponUsage(couponCode.toUpperCase(), finalPrice);
          }

          toast.success('Payment successful! Order placed.');
          setPayLoading(false);
        },
        prefill: {
          name: userProfile?.name || '',
          contact: userProfile?.phone || '',
          email: userProfile?.email || '',
        },
        theme: { color: '#1a5c1a' },
        modal: {
          ondismiss: () => setPayLoading(false),
        },
      };

      new window.Razorpay(options).open();
    } catch {
      toast.error('Payment failed. Please try again.');
      setPayLoading(false);
    }
  };

  return (
    <>
      <div className="herbal-bg min-h-screen px-4 pt-4 pb-8">
        <div className="max-w-lg mx-auto">
          <h1 className="text-white text-2xl font-bold mb-6 text-center">Your Order</h1>

          {/* Product card */}
          <div className="bg-black/50 border border-green-800/50 rounded-2xl p-4 flex gap-4 mb-4">
            <Image
              src="/images/home-mobile.png"
              alt="Body Fitness Natural Aushadi"
              width={90}
              height={90}
              className="rounded-xl object-contain flex-shrink-0"
            />
            <div className="flex-1">
              <div className="text-white font-bold text-sm leading-tight">
                Body Fitness Natural Aushadi
              </div>
              <div className="text-green-300 text-xs mt-1">
                100% Herbal | 18+ Ayurvedic Herbs
              </div>
              <div className="text-green-300 text-xs">Weight Loss | Digestion | Energy</div>
              <div className="flex items-center gap-2 mt-2">
                <span className="line-through text-gray-500 text-xs">₹{totalOriginal}</span>
                <span className="text-yellow-400 font-black text-lg">₹{totalDiscounted}</span>
              </div>
              <div className="text-green-400 text-xs">Free shipping | Pan India</div>

              {/* Quantity controls */}
              <div className="flex items-center gap-3 mt-3">
                <span className="text-gray-300 text-xs font-semibold">Qty:</span>
                <div className="flex items-center border border-green-700/60 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="px-3 py-1 text-white bg-green-900/60 hover:bg-green-800/80 text-lg font-bold transition-colors"
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className="px-4 py-1 text-white font-bold text-sm bg-black/40">{quantity}</span>
                  <button
                    onClick={() => setQuantity(q => q + 1)}
                    className="px-3 py-1 text-white bg-green-900/60 hover:bg-green-800/80 text-lg font-bold transition-colors"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Coupon code */}
          {!couponApplied ? (
            <div className="flex gap-2 mb-4">
              <input
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                placeholder="Have a coupon code?"
                className="input-field flex-1"
              />
              <button
                onClick={applyCoupon}
                disabled={couponLoading}
                className="bg-green-700 text-white px-4 py-2 rounded-xl font-bold text-sm
                           hover:bg-green-600 transition disabled:opacity-60 flex-shrink-0"
              >
                {couponLoading ? '...' : 'Apply'}
              </button>
            </div>
          ) : (
            <div className="bg-green-900/50 border border-green-700/40 rounded-xl p-3 mb-4
                             flex items-center justify-between">
              <span className="text-green-300 text-sm">
                <strong>{couponCode}</strong> — {discount}% off applied!
              </span>
              <button
                onClick={() => { setCouponApplied(false); setDiscount(0); setCouponCode(''); }}
                className="text-red-400 text-xs underline"
              >
                Remove
              </button>
            </div>
          )}

          {/* Price summary */}
          <div className="bg-black/50 border border-green-800/40 rounded-xl p-4 mb-6 space-y-2">
            <div className="flex justify-between text-white text-sm">
              <span>Original Price {quantity > 1 ? `× ${quantity}` : ''}</span>
              <span className="line-through text-gray-400">₹{totalOriginal}</span>
            </div>
            <div className="flex justify-between text-green-400 text-sm">
              <span>Festival Discount</span>
              <span>− ₹{totalOriginal - totalDiscounted}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-green-400 text-sm">
                <span>Coupon ({couponCode})</span>
                <span>− ₹{totalDiscounted - finalPrice}</span>
              </div>
            )}
            <div className="flex justify-between text-green-400 text-sm">
              <span>Shipping</span>
              <span className="text-green-400">FREE</span>
            </div>
            <div className="border-t border-green-800/50 pt-2 flex justify-between
                             text-yellow-400 font-bold text-xl">
              <span>Total</span>
              <span>₹{finalPrice}</span>
            </div>
          </div>

          {/* Payment buttons */}
          <div className="space-y-3">
            <button
              onClick={handleRazorpayPayment}
              disabled={payLoading}
              className="btn-gold w-full py-4 text-base flex items-center justify-center gap-2"
            >
              {payLoading ? <MortarLoader /> : 'Pay Online (UPI / Card / NetBanking)'}
            </button>

            <div className="flex items-center gap-3">
              <div className="flex-1 h-px bg-green-800/50" />
              <span className="text-green-500 text-xs">OR</span>
              <div className="flex-1 h-px bg-green-800/50" />
            </div>

            <button
              onClick={() => setShowCOD(true)}
              className="btn-green py-4 text-base"
            >
              Cash on Delivery (COD)
            </button>
          </div>

          <p className="text-center text-green-400 text-xs mt-4">
            100% Secure | Genuine product guaranteed | Pan India delivery
          </p>
        </div>
      </div>

      {showCOD && <CODModal onClose={() => setShowCOD(false)} />}
    </>
  );
}