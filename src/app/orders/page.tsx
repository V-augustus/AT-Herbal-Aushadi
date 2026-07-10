'use client';
// src/app/orders/page.tsx
import { useEffect, useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { getUserOrders } from '../../lib/firestore';
import Link from 'next/link';

type OrderRecord = {
  id: string;
  amount: number;
  paymentMethod: string;
  paymentStatus: string;
  orderStatus: string;
  trackingId?: string;
  couponCode?: string;
  createdAt?: { seconds: number };
};

const statusColor: Record<string, string> = {
  delivered: 'text-green-400',
  shipped: 'text-blue-400',
  confirmed: 'text-yellow-400',
  placed: 'text-orange-400',
};

const statusLabel: Record<string, string> = {
  placed:    'Order Placed',
  confirmed: 'Confirmed',
  shipped:   'Shipped',
  delivered: 'Delivered',
};

export default function OrdersPage() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { setLoading(false); return; }
    getUserOrders(user.uid).then((data) => {
      setOrders(data as OrderRecord[]);
      setLoading(false);
    });
  }, [user]);

  return (
    <div className="herbal-bg min-h-screen px-4 pt-4 pb-8">
      <div className="max-w-lg mx-auto">
        <h1 className="text-white text-2xl font-bold mb-6">My Orders</h1>

        {!user ? (
          <div className="text-center py-12">
            <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-green-800/40 border border-green-700/40 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-400"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            </div>
            <p className="text-white font-bold mb-1">Please login to view your orders</p>
            <p className="text-green-300 text-sm">Your order history will appear here</p>
          </div>
        ) : loading ? (
          <div className="text-white text-center py-8">Loading your orders...</div>
        ) : orders.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-yellow-800/40 border border-yellow-700/40 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-yellow-400"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
            </div>
            <p className="text-white font-bold mb-1">No orders yet</p>
            <p className="text-green-300 text-sm mb-4">Place your first order today!</p>
            <Link href="/cart">
              <button className="btn-gold px-8 py-3 text-sm">Order Now</button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-black/50 border border-green-800/50 rounded-2xl p-4"
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <div className="text-white font-bold text-sm">Body Fitness Natural Aushadi</div>
                    <div className="text-gray-400 text-xs mt-0.5">
                      {order.paymentMethod === 'COD' ? 'Cash on Delivery' : 'Online Payment'}
                    </div>
                    {order.couponCode && (
                      <div className="text-green-400 text-xs mt-0.5">
                        Coupon: {order.couponCode}
                      </div>
                    )}
                  </div>
                  <div className="text-right">
                    <div className="text-yellow-400 font-bold text-lg">₹{order.amount}</div>
                    <div
                      className={`text-xs font-semibold mt-0.5 ${
                        statusColor[order.orderStatus] || 'text-gray-400'
                      }`}
                    >
                      {statusLabel[order.orderStatus] || order.orderStatus}
                    </div>
                  </div>
                </div>

                {/* Tracking */}
                {order.trackingId && (
                  <div className="bg-green-900/40 rounded-lg p-2.5 mt-2">
                    <div className="text-green-400 text-xs font-medium">
                      Tracking ID: <span className="font-mono">{order.trackingId}</span>
                    </div>
                    <div className="text-gray-400 text-xs mt-0.5">
                      Use this ID to track your shipment
                    </div>
                  </div>
                )}

                {/* Progress bar */}
                <div className="mt-3">
                  <div className="flex justify-between mb-1">
                    {['placed', 'confirmed', 'shipped', 'delivered'].map((s, i) => {
                      const statuses = ['placed', 'confirmed', 'shipped', 'delivered'];
                      const currentIdx = statuses.indexOf(order.orderStatus);
                      return (
                        <div
                          key={s}
                          className={`text-xs ${i <= currentIdx ? 'text-green-400' : 'text-gray-600'}`}
                        >
                          {i <= currentIdx ? '●' : '○'}
                        </div>
                      );
                    })}
                  </div>
                  <div className="h-1 bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-green-500 rounded-full transition-all"
                      style={{
                        width: `${
                          (['placed', 'confirmed', 'shipped', 'delivered'].indexOf(order.orderStatus) + 1) * 25
                        }%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}