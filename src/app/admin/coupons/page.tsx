// src/app/admin/coupons/page.tsx
'use client';
import { useEffect, useState } from 'react';
import {
  getAllAffiliateRequests,
  generateCouponCode,
  rejectAffiliateRequest,
  getAllCoupons,
} from '../../../lib/firestore';
import { AffiliateRequest, Coupon } from '../../../types';
import toast from 'react-hot-toast';
import Link from 'next/link';
export default function AdminCouponsPage() {
  const [requests, setRequests] = useState<(AffiliateRequest & { id: string })[]>([]);
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [discounts, setDiscounts] = useState<Record<string, number>>({});
  const [tab, setTab] = useState<'requests' | 'codes'>('requests');
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    const [reqs, codes] = await Promise.all([getAllAffiliateRequests(), getAllCoupons()]);
    setRequests(reqs as (AffiliateRequest & { id: string })[]);
    setCoupons(codes);
    setLoading(false);
  };

  useEffect(() => { loadData(); }, []);

  const handleApprove = async (req: AffiliateRequest & { id: string }) => {
    const discount = discounts[req.id] || 10;
    const code = await generateCouponCode(req.id, req.fullName, discount);
    toast.success(`Approved! Coupon code: ${code}`);
    loadData();
  };

  const handleReject = async (id: string) => {
    await rejectAffiliateRequest(id);
    toast.success('Request rejected');
    loadData();
  };

  return (
    <div className="min-h-screen bg-green-950 px-4 pt-4 pb-8">
      <div className="max-w-lg mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <Link href="/admin" className="text-green-400 text-sm">← Back</Link>
          <h1 className="text-white text-xl font-bold">Affiliates & Coupons</h1>
        </div>

        <div className="flex gap-2 mb-4">
          {(['requests', 'codes'] as const).map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-4 py-2 rounded-full text-xs font-bold ${
                tab === t ? 'bg-green-600 text-white' : 'bg-green-900/50 text-green-300'
              }`}>
              {t === 'requests' ? `Pending Requests (${requests.filter(r => r.status === 'pending').length})` : `Active Codes (${coupons.length})`}
            </button>
          ))}
        </div>

        {loading ? <div className="text-white text-center py-8">Loading...</div> : (
          tab === 'requests' ? (
            <div className="space-y-3">
              {requests.filter(r => r.status === 'pending').map((req) => (
                <div key={req.id}
                  className="bg-black/50 border border-green-800/50 rounded-xl p-4">
                  <div className="text-white font-bold">{req.fullName}</div>
                  <div className="text-green-400 text-sm">📱 {req.phone}</div>
                  <div className="text-gray-400 text-xs mt-1">
                    Instagram: <a href={`https://instagram.com/${req.instagramHandle}`}
                      target="_blank" className="text-pink-400">@{req.instagramHandle}</a>
                    {req.instagramFollowers && ` (${req.instagramFollowers.toLocaleString()} followers)`}
                  </div>
                  {req.facebookHandle && (
                    <div className="text-gray-400 text-xs">
                      Facebook: <a href={req.facebookHandle} target="_blank"
                        className="text-blue-400">View Profile</a>
                    </div>
                  )}
                  {req.message && (
                    <p className="text-gray-300 text-xs mt-2 italic">"{req.message}"</p>
                  )}

                  <div className="mt-3 flex gap-2 items-center">
                    <div className="flex items-center gap-1">
                      <span className="text-green-300 text-xs">Discount %:</span>
                      <input
                        type="number"
                        value={discounts[req.id] || 10}
                        onChange={(e) => setDiscounts(prev => ({
                          ...prev, [req.id]: Number(e.target.value)
                        }))}
                        className="w-14 input-field text-xs py-1"
                        min={1} max={50}
                      />
                    </div>
                    <button onClick={() => handleApprove(req)}
                      className="flex-1 bg-green-700 text-white text-xs py-1.5 rounded-lg font-bold">
                      ✓ Approve & Generate Code
                    </button>
                    <button onClick={() => handleReject(req.id)}
                      className="flex-1 bg-red-800 text-white text-xs py-1.5 rounded-lg font-bold">
                      ✗ Reject
                    </button>
                  </div>
                </div>
              ))}
              {requests.filter(r => r.status === 'pending').length === 0 && (
                <div className="text-green-300 text-center py-8">No pending requests.</div>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              {coupons.map((coupon) => (
                <div key={coupon.code}
                  className="bg-black/50 border border-green-800/50 rounded-xl p-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="text-yellow-400 font-black text-lg">{coupon.code}</span>
                      <div className="text-white text-sm">{coupon.affiliateName}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-green-400 font-bold">{coupon.discountPercent}% OFF</div>
                      <div className="text-gray-400 text-xs">{coupon.usageCount} uses</div>
                      <div className="text-yellow-400 text-xs">₹{coupon.totalRevenue} revenue</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )
        )}
      </div>
    </div>
  );
}