'use client';
// src/components/popups/LoginPopup.tsx
import { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { PhoneOTPForm } from './PhoneOTPForm';
import Image from 'next/image';

export function LoginPopup() {
  const [show, setShow]   = useState(false);
  const { user, loading } = useAuth();

  useEffect(() => {
    if (loading || user) return;
    // Show after 15 seconds
    const timer = setTimeout(() => setShow(true), 15000);
    return () => clearTimeout(timer);
  }, [user, loading]);

  // Hide the bottom navigation bar and call button when popup is active
  useEffect(() => {
    if (show && !user && !loading) {
      document.body.classList.add('login-popup-active');
    } else {
      document.body.classList.remove('login-popup-active');
    }
    return () => {
      document.body.classList.remove('login-popup-active');
    };
  }, [show, user, loading]);

  if (loading || !show || user) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center px-4"
      style={{ backdropFilter: 'blur(12px)', backgroundColor: 'rgba(0,0,0,0.85)' }}
    >
      <div
        className="bg-white w-full max-w-md shadow-2xl relative
                   rounded-2xl max-h-[90vh] overflow-y-auto"
      >
        {/* Close button */}
        <button
          onClick={() => setShow(false)}
          aria-label="Close"
          className="absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center
                     bg-white/20 hover:bg-white/40 text-white rounded-full
                     transition-colors duration-200 text-lg font-bold"
        >
          ✕
        </button>

        {/* Green header */}
        <div className="bg-gradient-to-r from-green-800 to-green-600 rounded-t-2xl px-6 pt-6 pb-5 text-center">
          <Image
            src="/images/logo.jpg"
            alt="Body Fitness Natural"
            width={68}
            height={68}
            className="mx-auto object-contain rounded-xl mb-3"
          />
          <h2 className="text-white font-bold text-xl leading-tight">
            🌿 Get an exclusive offer!
          </h2>
          <p className="text-green-200 text-sm mt-1">
            Login now and get an exclusive discount on your first order!           </p>
        </div>

        {/* Form */}
        <div className="px-6 pt-5 pb-6">
          <PhoneOTPForm onSuccess={() => setShow(false)} />
        </div>
      </div>
    </div>
  );
}