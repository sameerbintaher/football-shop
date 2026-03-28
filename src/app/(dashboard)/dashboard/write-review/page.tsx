'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ReviewForm } from '@/components/product/ReviewForm';

interface Order {
  _id: string;
  orderNumber: string;
  status: string;
  items: {
    product?: { _id: string; name: string; images: string[] };
    name: string;
  }[];
  createdAt: string;
}

interface Review {
  productId: string;
  productName: string;
}

export default function WriteReviewPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<Review | null>(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem('fsb_auth_token');
      const res = await fetch('/api/orders?status=delivered', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      if (data.success) {
        setOrders(data.data.orders);
      }
    } catch (error) {
      console.error('Fetch orders error:', error);
    } finally {
      setLoading(false);
    }
  };

  // Get products that haven't been reviewed yet
  const availableProducts = orders.flatMap((order) =>
    order.items
      .filter((item) => item.product)
      .map((item) => ({
        productId: item.product!._id,
        productName: item.product!.name,
      }))
  );

  return (
    <div className="py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="section-title mb-2">Write a Review</h1>
          <p className="text-gray-600">
            Share your experience with products you&apos;ve purchased
          </p>
        </div>

        {selectedProduct ? (
          <div>
            <button
              onClick={() => setSelectedProduct(null)}
              className="mb-4 text-primary-600 hover:text-primary-700 font-medium"
            >
              ← Back to products
            </button>
            <ReviewForm
              productId={selectedProduct.productId}
              productName={selectedProduct.productName}
              onSuccess={() => setSelectedProduct(null)}
            />
          </div>
        ) : loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          </div>
        ) : availableProducts.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
            <div className="text-6xl mb-4">📝</div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              No Products to Review
            </h2>
            <p className="text-gray-600 mb-6">
              {orders.length === 0
                ? "You haven't placed any orders yet."
                : "You've already reviewed all your delivered products."}
            </p>
            {orders.length === 0 ? (
              <Link href="/products" className="btn-primary">
                Browse Products
              </Link>
            ) : (
              <Link href="/dashboard/orders" className="btn-primary">
                View Orders
              </Link>
            )}
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Select a Product to Review
            </h2>
            <div className="space-y-3">
              {availableProducts.map((product, index) => (
                <button
                  key={`${product.productId}-${index}`}
                  onClick={() => setSelectedProduct(product)}
                  className="w-full flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors text-left"
                >
                  <span className="font-medium text-gray-900">
                    {product.productName}
                  </span>
                  <span className="text-primary-600">Write Review →</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
