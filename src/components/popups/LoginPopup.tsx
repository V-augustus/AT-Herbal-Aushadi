'use client';
// src/components/popups/LoginPopup.tsx
import { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { SignupForm } from './SignupForm';
import { LoginForm } from './LoginForm';
import Image from 'next/image';

export function LoginPopup() {
  const [show, setShow]       = useState(false);
  const [isLogin, setIsLogin] = useState(false);
  const { user, loading }     = useAuth();

  useEffect(() => {
    if (loading || user) return;
    // Show after 3 seconds — then stays until user registers/logs in
    const timer = setTimeout(() => setShow(true), 3000);
    return () => clearTimeout(timer);
  }, [user, loading]);

  if (loading || !show || user) return null;

  return (
    // Full-screen overlay — z-[60] so it covers everything including navbar/bottom bar
    // No onClick dismiss, no X button — stays until user completes auth
    <div
      className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center px-4"
      style={{ backdropFilter: 'blur(12px)', backgroundColor: 'rgba(0,0,0,0.82)' }}
    >
      <div
        className="bg-white w-full max-w-md shadow-2xl relative
                   rounded-t-3xl sm:rounded-2xl
                   max-h-[92vh] overflow-y-auto"
      >
        {/* Green header */}
        <div className="bg-gradient-to-r from-green-800 to-green-600 rounded-t-3xl sm:rounded-t-2xl px-6 pt-6 pb-5 text-center">
          <Image
            src="/images/logo.jpg"
            alt="Body Fitness Natural"
            width={68}
            height={68}
            className="mx-auto object-contain rounded-xl mb-3"
          />
          <h2 className="text-white font-bold text-xl leading-tight">
            {isLogin ? 'Welcome Back!' : '🌿 Exclusive Herbal Offer'}
          </h2>
          <p className="text-green-200 text-sm mt-1">
            {isLogin
              ? 'Login to continue'
              : 'Register free — our team will call you with a special deal'}
          </p>
        </div>

        {/* Form */}
        <div className="px-6 pt-5 pb-6">
          {isLogin
            ? <LoginForm  onSuccess={() => setShow(false)} />
            : <SignupForm onSuccess={() => setShow(false)} />}

          <p className="text-center text-sm mt-5 text-gray-500">
            {isLogin ? "Don't have an account? " : 'Already registered? '}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-green-700 font-bold underline"
            >
              {isLogin ? 'Sign Up Free' : 'Login'}
            </button>
          </p>

          <p className="text-center text-[11px] text-gray-400 mt-3">
            🔒 Your information is safe &amp; never shared
          </p>
        </div>
      </div>
    </div>
  );
}