'use client';
// src/app/admin/page.tsx
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function AdminPage() {
  const [password, setPassword] = useState('');
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      if (sessionStorage.getItem('adminAuth') === 'true') setIsAuth(true);
    }
  }, []);

  const handleLogin = () => {
    if (password === process.env.NEXT_PUBLIC_ADMIN_PASSWORD) {
      setIsAuth(true);
      sessionStorage.setItem('adminAuth', 'true');
    } else {
      alert('Incorrect password. Please try again.');
    }
  };

  if (!isAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-green-950 px-4">
        <div className="bg-white rounded-2xl p-8 w-full max-w-sm shadow-2xl">
          <div className="text-center mb-6">
            <h2 className="text-xl font-bold text-green-800">Admin Panel</h2>
            <p className="text-gray-500 text-sm mt-1">Body Fitness Natural</p>
          </div>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
            placeholder="Enter admin password"
            className="input-field mb-4"
          />
          <button
            onClick={handleLogin}
            className="w-full bg-green-700 text-white py-3 rounded-xl font-bold hover:bg-green-800 transition"
          >
            Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-green-950 px-4 pt-4 pb-8">
      <div className="max-w-lg mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-white text-2xl font-bold">Admin Dashboard</h1>
            <p className="text-green-400 text-xs mt-0.5">Body Fitness Natural</p>
          </div>
          <button
            onClick={() => {
              sessionStorage.removeItem('adminAuth');
              setIsAuth(false);
            }}
            className="text-red-400 text-sm border border-red-800/60 rounded-lg px-3 py-1.5
                       hover:bg-red-900/20 transition"
          >
            Logout
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {[
            { href: '/admin/leads',   label: 'All Leads',             desc: 'View & manage customer leads',          color: 'border-blue-800/50' },
            { href: '/admin/reviews', label: 'Reviews',               desc: 'Approve / delete reviews',              color: 'border-yellow-800/50' },
            { href: '/admin/coupons', label: 'Affiliates & Coupons',  desc: 'Approve influencers & generate codes',  color: 'border-purple-800/50' },
            { href: '/admin/orders',  label: 'Orders',                desc: 'Manage all orders & tracking',          color: 'border-green-700/50' },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`bg-green-900/50 border ${item.color} rounded-2xl p-4
                          hover:bg-green-800/50 transition active:scale-95`}
            >
              <div className="text-white font-bold text-sm mb-0.5">{item.label}</div>
              <div className="text-green-400 text-xs mt-0.5 leading-tight">{item.desc}</div>
            </Link>
          ))}
        </div>

        <div className="mt-6 bg-black/30 border border-green-900/40 rounded-2xl p-4">
          <p className="text-green-400 text-xs font-bold mb-2">Quick Info</p>
          <div className="text-green-300 text-xs space-y-1">
            <p>• All leads are saved with source tag (registration/whatsapp/COD)</p>
            <p>• Reviews need approval before showing publicly</p>
            <p>• Affiliate coupon codes are auto-generated on approval</p>
            <p>• Mark leads as &quot;contacted&quot; after calling to track tele-calling</p>
          </div>
        </div>
      </div>
    </div>
  );
}