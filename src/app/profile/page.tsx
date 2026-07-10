'use client';
// src/app/profile/page.tsx
import { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { saveUserProfile } from '../../lib/firestore';
import Link from 'next/link';
import toast from 'react-hot-toast';

export default function ProfilePage() {
  const { user, userProfile, logout } = useAuth();
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (userProfile) {
      setName(userProfile.name || '');
      setAddress(userProfile.address || '');
      setCity(userProfile.city || '');
      setState(userProfile.state || '');
    }
  }, [userProfile]);

  if (!user) {
    return (
      <div className="herbal-bg min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-green-800/40 border border-green-700/40 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-400"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          </div>
          <p className="text-white text-lg font-bold mb-1">Please login first</p>
          <p className="text-green-300 text-sm">Register or login to access your profile</p>
        </div>
      </div>
    );
  }

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveUserProfile({
        uid: user.uid,
        name,
        phone: userProfile?.phone || '',
        address,
        city,
        state,
      });
      toast.success('Profile updated!');
    } catch {
      toast.error('Failed to save. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="herbal-bg min-h-screen px-4 pt-4 pb-8">
      <div className="max-w-lg mx-auto">
        <h1 className="text-white text-2xl font-bold mb-6">My Profile</h1>

        <div className="bg-black/50 border border-green-800/50 rounded-2xl p-5 space-y-4 mb-4">

          <div>
            <label className="text-green-300 text-xs font-medium block mb-1">Full Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="input-field"
              placeholder="Your full name"
            />
          </div>

          <div>
            <label className="text-green-300 text-xs font-medium block mb-1">
              Mobile Number (cannot change)
            </label>
            <input
              value={userProfile?.phone || ''}
              disabled
              className="input-field opacity-60 cursor-not-allowed"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-green-300 text-xs font-medium block mb-1">City</label>
              <input
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="input-field"
                placeholder="Your city"
              />
            </div>
            <div>
              <label className="text-green-300 text-xs font-medium block mb-1">State</label>
              <input
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="input-field"
                placeholder="Your state"
              />
            </div>
          </div>

          <div>
            <label className="text-green-300 text-xs font-medium block mb-1">Delivery Address</label>
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="input-field"
              rows={3}
              placeholder="House no, street, locality, pincode"
            />
          </div>

          <button
            onClick={handleSave}
            disabled={saving}
            className="btn-green py-3 font-bold disabled:opacity-60"
          >
            {saving ? 'Saving...' : '✓ Save Changes'}
          </button>
        </div>

        {/* Quick links */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <Link href="/orders"
            className="bg-black/40 border border-green-800/40 rounded-xl p-3 text-center
                       text-green-300 text-sm hover:bg-green-900/30 transition">
            My Orders
          </Link>
          <Link href="/affiliate"
            className="bg-black/40 border border-green-800/40 rounded-xl p-3 text-center
                       text-green-300 text-sm hover:bg-green-900/30 transition">
            Become Affiliate
          </Link>
        </div>

        <button
          onClick={logout}
          className="w-full border border-red-700/60 text-red-400 py-3 rounded-xl
                     text-sm font-bold hover:bg-red-900/20 transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
}