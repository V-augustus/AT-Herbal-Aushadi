'use client';
// src/app/affiliate/page.tsx
import { useForm } from 'react-hook-form';
import { submitAffiliateRequest } from '../../lib/firestore';
import toast from 'react-hot-toast';
import { useState } from 'react';

type AffiliateData = {
  fullName: string;
  phone: string;
  instagramHandle: string;
  instagramFollowers: number;
  facebookHandle: string;
  facebookFollowers: number;
  city: string;
  message: string;
};

export default function AffiliatePage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<AffiliateData>();
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = async (data: AffiliateData) => {
    try {
      await submitAffiliateRequest({ ...data, createdAt: new Date() });
      toast.success("Request submitted! We'll contact you within 2–3 days.");
      setSubmitted(true);
      reset();
    } catch {
      toast.error('Failed to submit. Please try again.');
    }
  };

  if (submitted) {
    return (
      <div className="herbal-bg min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-sm">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-700/40 border border-green-500/50 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-green-400"><polyline points="20 6 9 17 4 12" /></svg>
          </div>
          <h2 className="text-white text-2xl font-bold mb-3">Request Submitted!</h2>
          <p className="text-green-300 text-sm leading-relaxed">
            Our team will verify your Instagram and Facebook accounts and contact you within
            2–3 business days with your unique coupon code.
          </p>
          <div className="mt-4 bg-black/40 border border-green-800/40 rounded-xl p-4 text-left">
            <p className="text-green-400 text-xs font-bold mb-2">What happens next?</p>
            <ol className="text-green-300 text-xs space-y-1 list-decimal list-inside">
              <li>Admin reviews your social media profile</li>
              <li>If approved, a unique coupon code is generated for you</li>
              <li>We WhatsApp you the code and commission details</li>
              <li>Share with your followers and earn on every sale!</li>
            </ol>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="herbal-bg min-h-screen px-4 pt-4 pb-8">
      <div className="max-w-lg mx-auto">

        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-yellow-500/20 border border-yellow-500/40 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-yellow-400"><path d="M20.42 4.58a5.4 5.4 0 0 0-7.65 0l-.77.78-.77-.78a5.4 5.4 0 0 0-7.65 7.65l.77.78L12 21l7.65-7.65.77-.78a5.4 5.4 0 0 0 0-7.64z"/></svg>
          </div>
          <h1 className="text-white text-2xl font-bold">Become an Affiliate</h1>
          <p className="text-green-300 text-sm mt-2 leading-relaxed">
            Promote Body Fitness Natural with your unique coupon code and earn commission on every sale.
          </p>
        </div>

        {/* How it works */}
        <div className="bg-black/40 border border-green-800/40 rounded-2xl p-4 mb-5">
          <p className="text-yellow-400 font-bold text-sm mb-2">How it works</p>
          <div className="space-y-1.5 text-green-300 text-xs">
            <div className="flex gap-2"><span>1.</span><span>Submit your Instagram/Facebook details below</span></div>
            <div className="flex gap-2"><span>2.</span><span>Admin verifies your account (2–3 days)</span></div>
            <div className="flex gap-2"><span>3.</span><span>You receive a unique discount coupon code</span></div>
            <div className="flex gap-2"><span>4.</span><span>Share it with followers — earn on every order placed with your code</span></div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-black/50 border border-green-800/50 rounded-2xl p-5 space-y-3"
        >
          <div>
            <label className="text-green-300 text-xs font-medium block mb-1">Full Name *</label>
            <input
              {...register('fullName', { required: true })}
              placeholder="Your full name"
              className="input-field"
            />
          </div>

          <div>
            <label className="text-green-300 text-xs font-medium block mb-1">WhatsApp Number *</label>
            <input
              {...register('phone', { required: true })}
              placeholder="10-digit WhatsApp number"
              type="tel"
              inputMode="numeric"
              maxLength={10}
              className="input-field"
            />
          </div>

          <div>
            <label className="text-green-300 text-xs font-medium block mb-1">Instagram Username *</label>
            <input
              {...register('instagramHandle', { required: true })}
              placeholder="@yourusername (without @)"
              className="input-field"
            />
          </div>

          <div>
            <label className="text-green-300 text-xs font-medium block mb-1">Instagram Followers</label>
            <input
              {...register('instagramFollowers')}
              placeholder="e.g. 5000"
              type="number"
              inputMode="numeric"
              className="input-field"
            />
          </div>

          <div>
            <label className="text-green-300 text-xs font-medium block mb-1">Facebook Profile URL</label>
            <input
              {...register('facebookHandle')}
              placeholder="https://facebook.com/yourprofile"
              type="url"
              className="input-field"
            />
          </div>

          <div>
            <label className="text-green-300 text-xs font-medium block mb-1">Facebook Followers</label>
            <input
              {...register('facebookFollowers')}
              placeholder="e.g. 3000"
              type="number"
              inputMode="numeric"
              className="input-field"
            />
          </div>

          <div>
            <label className="text-green-300 text-xs font-medium block mb-1">City *</label>
            <input
              {...register('city', { required: true })}
              placeholder="Your city"
              className="input-field"
            />
          </div>

          <div>
            <label className="text-green-300 text-xs font-medium block mb-1">
              Why do you want to partner with us?
            </label>
            <textarea
              {...register('message')}
              placeholder="Tell us about yourself and your audience..."
              className="input-field"
              rows={3}
            />
          </div>

          <div className="bg-green-900/30 border border-green-700/30 rounded-xl p-3 text-green-300 text-xs">
            Note: Your social media accounts will be reviewed by our admin before your coupon code is
            generated. Only genuine influencers with active audiences will be approved.
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-gold w-full py-3 text-sm disabled:opacity-60"
          >
            {isSubmitting ? 'Submitting...' : 'Submit Affiliate Request →'}
          </button>
        </form>
      </div>
    </div>
  );
}