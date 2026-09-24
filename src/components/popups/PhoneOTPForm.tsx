'use client';
// src/components/popups/PhoneOTPForm.tsx
// Signup / login — collects name, phone & city. No OTP required.
import { useState } from 'react';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from 'firebase/auth';
import { auth } from '../../lib/firebase';
import { saveUserProfile, saveLead } from '../../lib/firestore';
import toast from 'react-hot-toast';

export function PhoneOTPForm({ onSuccess }: { onSuccess: () => void }) {
  const [name, setName]   = useState('');
  const [phone, setPhone] = useState('');
  const [age, setAge] = useState('');
  const [city, setCity]   = useState('');
  const [problem, setProblem] = useState('');
  const [loading, setLoading] = useState(false);

  const isValidPhone = (num: string): boolean => {
    if (num.length !== 10) return false;
    // Indian mobiles must start with 6, 7, 8, or 9
    if (!/^[6-9]/.test(num)) return false;
    // Block all-same-digit numbers (e.g. 9999999999, 8888888888)
    if (/^(\d)\1{9}$/.test(num)) return false;
    // Block common fake sequences
    if (['1234567890', '0987654321', '1111111111', '0000000000'].includes(num)) return false;
    return true;
  };

  const handleSubmit = async () => {
    if (!name.trim())        { toast.error('Please enter your name'); return; }
    if (!isValidPhone(phone)) { toast.error('Enter a valid 10-digit Indian mobile number'); return; }
    if (!city.trim())        { toast.error('Please enter your city'); return; }

    setLoading(true);
    const email    = `${phone}@atherbal.com`;
    const password = phone;

    try {
      // Try to create account first
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      const uid  = cred.user.uid;

      await saveUserProfile({ uid, name, phone, city, email: '' });
      await saveLead({
        uid,
        name,
        phone,
        age,
        city,
        problem,
        email: '',
        leadType: 'registration',
        source: 'login_popup',
        utmSource:
          typeof window !== 'undefined'
            ? new URLSearchParams(window.location.search).get('utm_source') || 'direct'
            : 'direct',
        utmCampaign:
          typeof window !== 'undefined'
            ? new URLSearchParams(window.location.search).get('utm_campaign') || ''
            : '',
        contacted: false,
        createdAt: new Date(),
      });

      toast.success('Welcome! You now have full access. 🌿');
      onSuccess();
    } catch (err: unknown) {
      const error = err as { code?: string };

      if (error.code === 'auth/email-already-in-use') {
        // Account exists — sign in
        try {
          await signInWithEmailAndPassword(auth, email, password);
          toast.success('Welcome back! 🌿');
          onSuccess();
        } catch {
          toast.error('Login failed. Please try again.');
        }
      } else {
        console.error(err);
        toast.error('Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Name */}
      <div>
        <label className="text-gray-600 text-xs font-medium block mb-1">Full Name *</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your full name"
          className="input-field"
          autoComplete="name"
        />
      </div>

      {/* Phone */}
      <div>
        <label className="text-gray-600 text-xs font-medium block mb-1">Mobile Number *</label>
        <div className="flex">
          <span className="flex items-center px-3 bg-gray-100 border border-r-0 border-gray-300 rounded-l-lg text-gray-600 text-sm font-medium select-none">
            +91
          </span>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
            placeholder="10-digit mobile number"
            type="tel"
            inputMode="numeric"
            maxLength={10}
            className="input-field rounded-l-none"
            autoComplete="tel"
          />
        </div>
      </div>

      {/* City */}
      <div>
        <label className="text-gray-600 text-xs font-medium block mb-1">City *</label>
        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Your city (e.g. Delhi, Mumbai)"
          className="input-field"
          autoComplete="address-level2"
        />
      </div>

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="w-full bg-green-700 text-white font-bold py-3 rounded-xl
                   hover:bg-green-800 transition disabled:opacity-60"
      >
        {loading ? 'Please wait…' : 'Get Free Access →'}
      </button>

      <p className="text-center text-[11px] text-gray-400">
        🔒 Your information is safe &amp; never shared
      </p>
    </div>
  );
}
