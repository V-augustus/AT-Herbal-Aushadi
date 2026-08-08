'use client';
// src/components/popups/PhoneOTPForm.tsx
import { useState, useEffect, useRef } from 'react';
import {
  RecaptchaVerifier,
  signInWithPhoneNumber,
  type ConfirmationResult,
} from 'firebase/auth';
import { auth } from '../../lib/firebase';
import { saveUserProfile, saveLead } from '../../lib/firestore';
import toast from 'react-hot-toast';

type Step = 'details' | 'otp';

export function PhoneOTPForm({ onSuccess }: { onSuccess: () => void }) {
  const [step, setStep]   = useState<Step>('details');
  const [name, setName]   = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp]     = useState('');
  const [loading, setLoading]   = useState(false);
  const [countdown, setCountdown] = useState(0);

  const confirmRef  = useRef<ConfirmationResult | null>(null);
  const verifierRef = useRef<RecaptchaVerifier | null>(null);

  /* ── countdown timer after OTP sent ── */
  useEffect(() => {
    if (countdown <= 0) return;
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  /* ── set up invisible reCAPTCHA ── */
  const getVerifier = (): RecaptchaVerifier => {
    if (!verifierRef.current) {
      verifierRef.current = new RecaptchaVerifier(
        auth,
        'recaptcha-anchor',   // hidden div in DOM
        { size: 'invisible' }
      );
    }
    return verifierRef.current;
  };

  /* ── Step 1: send OTP ── */
  const sendOTP = async () => {
    if (!name.trim()) { toast.error('Please enter your name'); return; }
    if (phone.length !== 10) { toast.error('Enter a valid 10-digit number'); return; }

    setLoading(true);
    try {
      const verifier = getVerifier();
      const result   = await signInWithPhoneNumber(auth, `+91${phone}`, verifier);
      confirmRef.current = result;
      setStep('otp');
      setCountdown(30);
      toast.success('OTP sent! Check your messages 📲');
    } catch (err: unknown) {
      console.error(err);
      // reset verifier so next attempt works
      verifierRef.current?.clear();
      verifierRef.current = null;
      toast.error('Failed to send OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  /* ── Step 2: verify OTP ── */
  const verifyOTP = async () => {
    if (otp.length !== 6) { toast.error('Enter the 6-digit OTP'); return; }
    if (!confirmRef.current) return;

    setLoading(true);
    try {
      const cred = await confirmRef.current.confirm(otp);
      const uid  = cred.user.uid;
      const isNew = cred.user.metadata.creationTime === cred.user.metadata.lastSignInTime;

      if (isNew) {
        await saveUserProfile({ uid, name, phone, email: '' });
        await saveLead({
          uid,
          name,
          phone,
          email: '',
          leadType: 'otp_registration',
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
      } else {
        toast.success('Welcome back! 🌿');
      }

      onSuccess();
    } catch {
      toast.error('Incorrect OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  /* ── Resend OTP ── */
  const resendOTP = async () => {
    verifierRef.current?.clear();
    verifierRef.current = null;
    setOtp('');
    await sendOTP();
  };

  return (
    <div className="space-y-4">
      {/* Invisible reCAPTCHA anchor — must be in DOM */}
      <div id="recaptcha-anchor" />

      {step === 'details' ? (
        <>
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

          <button
            onClick={sendOTP}
            disabled={loading}
            className="w-full bg-green-700 text-white font-bold py-3 rounded-xl
                       hover:bg-green-800 transition disabled:opacity-60"
          >
            {loading ? 'Sending OTP…' : 'Get OTP →'}
          </button>
        </>
      ) : (
        <>
          {/* OTP entry */}
          <p className="text-sm text-gray-600 text-center">
            OTP sent to <span className="font-semibold text-gray-800">+91 {phone}</span>
          </p>

          <div>
            <label className="text-gray-600 text-xs font-medium block mb-1">Enter OTP *</label>
            <input
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
              placeholder="● ● ● ● ● ●"
              type="tel"
              inputMode="numeric"
              maxLength={6}
              className="input-field text-center text-2xl tracking-[0.5em] font-bold"
              autoFocus
              autoComplete="one-time-code"
            />
          </div>

          <button
            onClick={verifyOTP}
            disabled={loading || otp.length !== 6}
            className="w-full bg-green-700 text-white font-bold py-3 rounded-xl
                       hover:bg-green-800 transition disabled:opacity-60"
          >
            {loading ? 'Verifying…' : 'Verify & Continue ✓'}
          </button>

          {/* Resend / change number */}
          <div className="flex justify-between text-xs text-gray-500">
            <button
              onClick={() => { setStep('details'); setOtp(''); }}
              className="underline"
            >
              ← Change number
            </button>
            {countdown > 0 ? (
              <span>Resend in {countdown}s</span>
            ) : (
              <button onClick={resendOTP} className="text-green-700 underline font-medium">
                Resend OTP
              </button>
            )}
          </div>
        </>
      )}

      <p className="text-center text-[11px] text-gray-400">
        🔒 Your information is safe &amp; never shared
      </p>
    </div>
  );
}
