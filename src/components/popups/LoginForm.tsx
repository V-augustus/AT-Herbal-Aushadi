'use client';
// src/components/popups/LoginForm.tsx
import { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../lib/firebase';
import toast from 'react-hot-toast';

export function LoginForm({ onSuccess }: { onSuccess: () => void }) {
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!phone || phone.length < 10) {
      toast.error('Enter a valid 10-digit mobile number');
      return;
    }
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, `${phone}@atherbal.com`, phone);
      toast.success('Welcome back! 🌿');
      onSuccess();
    } catch {
      toast.error('Number not registered. Please sign up first.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-3">
      <div>
        <label className="text-gray-600 text-xs font-medium block mb-1">Mobile Number</label>
        <input
          value={phone}
          onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
          placeholder="Enter 10-digit mobile number"
          type="tel"
          inputMode="numeric"
          maxLength={10}
          className="input-field"
        />
      </div>
      <button
        onClick={handleLogin}
        disabled={loading}
        className="w-full bg-green-700 text-white font-bold py-3 rounded-xl
                   hover:bg-green-800 transition disabled:opacity-60"
      >
        {loading ? '🏺 Logging in...' : 'Login →'}
      </button>
    </div>
  );
}