'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

interface Stats {
  totalOrders: number;
  pendingOrders: number;
  totalRevenue: number;
  totalProducts: number;
  totalUsers: number;
  logoRequests: number;
  pendingReviews: number;
}

export default function AdminPage() {
  const router = useRouter();
  const { user, isLoading } = useAuth();
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isLoading && (!user || user.role !== 'admin')) {
      router.push('/login');
    }
  }, [user, isLoading, router]);

  useEffect(() => {
    if (user?.role === 'admin') {
      fetchStats();
    }
  }, [user]);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem('fsb_auth_token');
      const [ordersRes, productsRes, usersRes, logoRes, reviewsRes] = await Promise.all([
        fetch('/api/admin/orders?limit=1', { headers: { Authorization: `Bearer ${token}` } }),
        fetch('/api/admin/products?limit=1', { headers: { Authorization: `Bearer ${token}` } }),
        fetch('/api/admin/users?limit=1', { headers: { Authorization: `Bearer ${token}` } }),
        fetch('/api/admin/logo-requests?limit=1', { headers: { Authorization: `Bearer ${token}` } }),
        fetch('/api/admin/reviews?isApproved=false&limit=1', { headers: { Authorization: `Bearer ${token}` } }),
      ]);

      const [ordersData, productsData, usersData, logoData, reviewsData] = await Promise.all([
        ordersRes.json(),
        productsRes.json(),
        usersRes.json(),
        logoRes.json(),
        reviewsRes.json(),
      ]);

      setStats({
        totalOrders: ordersData.data?.pagination?.total || 0,
        pendingOrders: 0,
        totalRevenue: 0,
        totalProducts: productsData.data?.pagination?.total || 0,
        totalUsers: usersData.data?.pagination?.total || 0,
        logoRequests: logoData.data?.pagination?.total || 0,
        pendingReviews: reviewsData.data?.pagination?.total || 0,
      });
    } catch (error) {
      console.error('Fetch stats error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (isLoading || (user && user.role !== 'admin')) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="section-title mb-8">Admin Dashboard</h1>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Orders</p>
                <p className="text-3xl font-bold text-gray-900">{stats?.totalOrders || 0}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">📦</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Products</p>
                <p className="text-3xl font-bold text-gray-900">{stats?.totalProducts || 0}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">⚽</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Users</p>
                <p className="text-3xl font-bold text-gray-900">{stats?.totalUsers || 0}</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">👥</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Logo Requests</p>
                <p className="text-3xl font-bold text-gray-900">{stats?.logoRequests || 0}</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">🎨</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          <Link href="/admin/products" className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">⚽</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Products</h3>
                <p className="text-sm text-gray-500">Manage inventory</p>
              </div>
            </div>
          </Link>

          <Link href="/admin/orders" className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">📦</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Orders</h3>
                <p className="text-sm text-gray-500">Process orders</p>
              </div>
            </div>
          </Link>

          <Link href="/admin/reviews" className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow relative">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">⭐</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Reviews</h3>
                <p className="text-sm text-gray-500">Moderate reviews</p>
              </div>
            </div>
            {stats?.pendingReviews && stats.pendingReviews > 0 && (
              <span className="absolute top-4 right-4 bg-accent-600 text-white text-xs font-bold px-2 py-1 rounded-full">
                {stats.pendingReviews} Pending
              </span>
            )}
          </Link>

          <Link href="/admin/logo-requests" className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">🎨</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Logo Requests</h3>
                <p className="text-sm text-gray-500">Review requests</p>
              </div>
            </div>
          </Link>

          <Link href="/admin/users" className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">👥</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Users</h3>
                <p className="text-sm text-gray-500">Manage users</p>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
