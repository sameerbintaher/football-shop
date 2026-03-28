'use client';

import { useEffect, useState } from 'react';

interface Review {
  _id: string;
  userName: string;
  user?: { name: string; email: string };
  rating: number;
  title: string;
  content: string;
  isApproved: boolean;
  isVerifiedPurchase: boolean;
  product?: { name: string };
  createdAt: string;
}

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    fetchReviews();
  }, [filter]);

  const fetchReviews = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('fsb_auth_token');
      const params = filter ? `?isApproved=${filter}` : '';
      const res = await fetch(`/api/admin/reviews${params}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setReviews(data.data.reviews);
      }
    } catch (error) {
      console.error('Fetch reviews error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id: string) => {
    try {
      const token = localStorage.getItem('fsb_auth_token');
      const res = await fetch(`/api/admin/reviews/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ isApproved: true }),
      });
      if (res.ok) {
        fetchReviews();
      }
    } catch (error) {
      console.error('Update review error:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this review?')) return;
    try {
      const token = localStorage.getItem('fsb_auth_token');
      const res = await fetch(`/api/admin/reviews/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        fetchReviews();
      }
    } catch (error) {
      console.error('Delete review error:', error);
    }
  };

  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="section-title mb-0">Customer Reviews</h1>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="input-field w-auto"
          >
            <option value="">All Reviews</option>
            <option value="true">Approved</option>
            <option value="false">Pending</option>
          </select>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          </div>
        ) : reviews.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
            <p className="text-gray-500">No reviews found</p>
          </div>
        ) : (
          <div className="space-y-4">
            {reviews.map((review) => (
              <div
                key={review._id}
                className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center text-xl font-bold text-white">
                      {review.userName.charAt(0)}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">
                        {review.userName}
                        {review.isVerifiedPurchase && (
                          <span className="ml-2 px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                            Verified Buyer
                          </span>
                        )}
                      </div>
                      <div className="text-sm text-gray-500">
                        {new Date(review.createdAt).toLocaleDateString('en-BD')}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl">
                      {'⭐'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                    </span>
                    {!review.isApproved && (
                      <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs rounded-full">
                        Pending
                      </span>
                    )}
                    {review.isApproved && (
                      <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                        Approved
                      </span>
                    )}
                  </div>
                </div>

                {review.product && (
                  <p className="text-sm text-primary-600 mb-2">
                    Product: {review.product.name}
                  </p>
                )}

                <h3 className="font-semibold text-gray-900 mb-2">
                  {review.title}
                </h3>
                <p className="text-gray-600 mb-4">{review.content}</p>

                <div className="flex space-x-3">
                  {!review.isApproved && (
                    <button
                      onClick={() => handleApprove(review._id)}
                      className="btn-primary text-sm py-2 px-4"
                    >
                      ✓ Approve
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(review._id)}
                    className="px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 text-sm font-medium"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
