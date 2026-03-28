'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { formatPrice } from '@/utils/helpers';

interface Order {
  _id: string;
  orderNumber: string;
  status: string;
  paymentMethod: string;
  paymentStatus: string;
  items: {
    product?: { name: string; images: string[] };
    name: string;
    price: number;
    quantity: number;
    isWholesale: boolean;
    customLogo?: { requested: boolean; details?: string };
  }[];
  subtotal: number;
  wholesaleDiscount: number;
  logoSetupFees: number;
  deliveryCharge: number;
  total: number;
  shippingAddress: {
    name: string;
    phone: string;
    street: string;
    city: string;
    division: string;
    zipCode: string;
  };
  notes?: string;
  trackingNumber?: string;
  createdAt: string;
  deliveredAt?: string;
}

export default function OrderDetailPage() {
  const params = useParams();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (params.id) {
      fetchOrder(params.id as string);
    }
  }, [params.id]);

  const fetchOrder = async (id: string) => {
    try {
      const token = localStorage.getItem('fsb_auth_token');
      const res = await fetch(`/api/orders/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      if (data.success) {
        setOrder(data.data.order);
      }
    } catch (error) {
      console.error('Fetch order error:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      pending: 'bg-yellow-100 text-yellow-800',
      confirmed: 'bg-blue-100 text-blue-800',
      processing: 'bg-purple-100 text-purple-800',
      shipped: 'bg-indigo-100 text-indigo-800',
      delivered: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Order Not Found</h1>
        <Link href="/dashboard/orders" className="btn-primary">
          Back to Orders
        </Link>
      </div>
    );
  }

  return (
    <div className="py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="section-title mb-0">Order #{order.orderNumber}</h1>
            <p className="text-gray-500">Placed on {new Date(order.createdAt).toLocaleDateString('en-BD')}</p>
          </div>
          <span className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
          </span>
        </div>

        {/* Order Items */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Items</h2>
          <ul className="space-y-4">
            {order.items.map((item, index) => (
              <li key={index} className="flex items-center space-x-4 pb-4 border-b last:border-0">
                <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                  {item.product?.images?.[0] ? (
                    <img src={item.product.images[0]} alt={item.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="flex items-center justify-center h-full text-2xl">⚽</div>
                  )}
                </div>
                <div className="flex-grow">
                  <h3 className="font-medium text-gray-900">{item.name}</h3>
                  <p className="text-sm text-gray-500">
                    Quantity: {item.quantity} {item.isWholesale && '(Wholesale)'}
                  </p>
                  {item.customLogo?.requested && (
                    <p className="text-sm text-purple-600">✓ Custom Logo Requested</p>
                  )}
                </div>
                <p className="font-semibold text-gray-900">{formatPrice(item.price * item.quantity)}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Order Summary */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h2>
          <dl className="space-y-2">
            <div className="flex justify-between">
              <dt className="text-gray-600">Subtotal</dt>
              <dd>{formatPrice(order.subtotal)}</dd>
            </div>
            {order.wholesaleDiscount > 0 && (
              <div className="flex justify-between text-primary-600">
                <dt>Wholesale Discount</dt>
                <dd>-{formatPrice(order.wholesaleDiscount)}</dd>
              </div>
            )}
            {order.logoSetupFees > 0 && (
              <div className="flex justify-between">
                <dt className="text-gray-600">Logo Setup Fees</dt>
                <dd>{formatPrice(order.logoSetupFees)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-gray-600">Delivery Charge</dt>
              <dd>{formatPrice(order.deliveryCharge)}</dd>
            </div>
            <div className="border-t pt-2 flex justify-between font-bold text-lg">
              <dt>Total</dt>
              <dd>{formatPrice(order.total)}</dd>
            </div>
          </dl>
        </div>

        {/* Shipping Address */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Shipping Address</h2>
          <address className="not-italic text-gray-600">
            <p>{order.shippingAddress.name}</p>
            <p>{order.shippingAddress.phone}</p>
            <p>{order.shippingAddress.street}</p>
            <p>{order.shippingAddress.city}, {order.shippingAddress.division} {order.shippingAddress.zipCode}</p>
            <p>Bangladesh</p>
          </address>
        </div>

        {/* Payment & Tracking */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Payment Info</h2>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-gray-600">Method</dt>
                <dd className="font-medium capitalize">{order.paymentMethod.replace('_', ' ')}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-600">Status</dt>
                <dd className={`font-medium ${order.paymentStatus === 'paid' ? 'text-green-600' : 'text-yellow-600'}`}>
                  {order.paymentStatus.charAt(0).toUpperCase() + order.paymentStatus.slice(1)}
                </dd>
              </div>
            </dl>
          </div>

          {order.trackingNumber && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Tracking</h2>
              <p className="text-gray-600">Tracking Number:</p>
              <p className="font-mono font-medium">{order.trackingNumber}</p>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex space-x-4">
          <Link href="/dashboard/orders" className="btn-secondary">
            ← Back to Orders
          </Link>
          {order.status === 'delivered' && (
            <button className="btn-primary">
              Write a Review
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
