'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { formatPrice } from '@/utils/helpers';

interface LogoRequest {
  _id: string;
  productName: string;
  productId?: { name: string; images: string[] };
  quantity: number;
  logoType: string;
  status: string;
  quotation?: {
    setupFee: number;
    perUnitCost: number;
    totalCost: number;
  };
  createdAt: string;
}

export default function LogoRequestsPage() {
  const [requests, setRequests] = useState<LogoRequest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const token = localStorage.getItem('fsb_auth_token');
      const res = await fetch('/api/logo-requests', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      if (data.success) {
        setRequests(data.data.logoRequests);
      }
    } catch (error) {
      console.error('Fetch logo requests error:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      pending: 'bg-yellow-100 text-yellow-800',
      reviewing: 'bg-blue-100 text-blue-800',
      quoted: 'bg-purple-100 text-purple-800',
      approved: 'bg-green-100 text-green-800',
      in_production: 'bg-indigo-100 text-indigo-800',
      completed: 'bg-emerald-100 text-emerald-800',
      rejected: 'bg-red-100 text-red-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="section-title mb-0">Custom Logo Requests</h1>
          <Link href="/products" className="btn-primary">
            New Request
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          </div>
        ) : requests.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
            <div className="text-6xl mb-4">🎨</div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">No Logo Requests</h2>
            <p className="text-gray-600 mb-6">
              Request custom logo printing for your footballs. Minimum 10 pieces required.
            </p>
            <Link href="/products" className="btn-primary">
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {requests.map((request) => (
              <div
                key={request._id}
                className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-semibold text-gray-900">{request.productName}</h3>
                    <p className="text-sm text-gray-500">Qty: {request.quantity} pcs</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(request.status)}`}>
                    {request.status.replace('_', ' ').charAt(0).toUpperCase() + request.status.slice(1).replace('_', ' ')}
                  </span>
                </div>

                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-gray-600">Logo Type</dt>
                    <dd className="font-medium capitalize">{request.logoType}</dd>
                  </div>
                  {request.quotation && (
                    <>
                      <div className="flex justify-between">
                        <dt className="text-gray-600">Setup Fee</dt>
                        <dd className="font-medium">{formatPrice(request.quotation.setupFee)}</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-gray-600">Per Unit</dt>
                        <dd className="font-medium">{formatPrice(request.quotation.perUnitCost)}</dd>
                      </div>
                      <div className="flex justify-between font-semibold border-t pt-2">
                        <dt className="text-gray-900">Total</dt>
                        <dd className="text-gray-900">{formatPrice(request.quotation.totalCost)}</dd>
                      </div>
                    </>
                  )}
                </dl>

                <p className="text-xs text-gray-500 mt-4">
                  Submitted: {new Date(request.createdAt).toLocaleDateString('en-BD')}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
