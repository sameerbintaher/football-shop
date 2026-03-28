'use client';

import { useEffect, useState } from 'react';
import { formatPrice } from '@/utils/helpers';

interface LogoRequest {
  _id: string;
  user?: { name: string; email: string; phone: string };
  productName: string;
  quantity: number;
  logoType: string;
  requirements: string;
  status: string;
  quotation?: {
    setupFee: number;
    perUnitCost: number;
    totalCost: number;
    notes: string;
  };
  createdAt: string;
}

export default function AdminLogoRequestsPage() {
  const [requests, setRequests] = useState<LogoRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedRequest, setSelectedRequest] = useState<LogoRequest | null>(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const token = localStorage.getItem('fsb_auth_token');
      const res = await fetch('/api/admin/logo-requests', {
        headers: { Authorization: `Bearer ${token}` },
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

  const handleStatusUpdate = async (id: string, status: string, quotation?: unknown, rejectionReason?: string) => {
    try {
      const token = localStorage.getItem('fsb_auth_token');
      const res = await fetch(`/api/admin/logo-requests/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status, quotation, rejectionReason }),
      });
      const data = await res.json();
      if (data.success) {
        fetchRequests();
        setShowModal(false);
        setSelectedRequest(null);
      }
    } catch (error) {
      console.error('Update request error:', error);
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
        <h1 className="section-title mb-8">Custom Logo Requests</h1>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          </div>
        ) : requests.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
            <p className="text-gray-500">No logo requests yet</p>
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

                <dl className="space-y-2 text-sm mb-4">
                  <div className="flex justify-between">
                    <dt className="text-gray-600">Customer</dt>
                    <dd className="font-medium">{request.user?.name}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-gray-600">Logo Type</dt>
                    <dd className="font-medium capitalize">{request.logoType}</dd>
                  </div>
                  {request.quotation && (
                    <div className="border-t pt-2 mt-2">
                      <div className="flex justify-between">
                        <dt className="text-gray-600">Total Cost</dt>
                        <dd className="font-semibold">{formatPrice(request.quotation.totalCost)}</dd>
                      </div>
                    </div>
                  )}
                </dl>

                <p className="text-xs text-gray-500 mb-4">
                  Submitted: {new Date(request.createdAt).toLocaleDateString('en-BD')}
                </p>

                <button
                  onClick={() => {
                    setSelectedRequest(request);
                    setShowModal(true);
                  }}
                  className="btn-primary w-full text-sm py-2"
                >
                  Review Request
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Review Modal */}
      {showModal && selectedRequest && (
        <ReviewModal
          request={selectedRequest}
          onClose={() => {
            setShowModal(false);
            setSelectedRequest(null);
          }}
          onUpdate={handleStatusUpdate}
        />
      )}
    </div>
  );
}

function ReviewModal({ request, onClose, onUpdate }: { request: LogoRequest; onClose: () => void; onUpdate: (id: string, status: string, quotation?: unknown, rejectionReason?: string) => void }) {
  const [quotation, setQuotation] = useState({
    setupFee: request.quotation?.setupFee || 500,
    perUnitCost: request.quotation?.perUnitCost || 0,
    notes: request.quotation?.notes || '',
  });
  const [rejectionReason, setRejectionReason] = useState('');

  const totalCost = quotation.setupFee + (quotation.perUnitCost * request.quantity);

  const handleApprove = () => {
    onUpdate(request._id, 'quoted', {
      ...quotation,
      totalCost,
      validUntil: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    });
  };

  const handleReject = () => {
    if (!rejectionReason) {
      alert('Please provide a rejection reason');
      return;
    }
    onUpdate(request._id, 'rejected', undefined, rejectionReason);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b flex justify-between items-center">
          <h2 className="text-xl font-bold">Review Logo Request</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">✕</button>
        </div>

        <div className="p-6 space-y-6">
          {/* Request Details */}
          <div>
            <h3 className="font-semibold mb-3">Request Details</h3>
            <dl className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-gray-600">Product</dt>
                <dd className="font-medium">{request.productName}</dd>
              </div>
              <div>
                <dt className="text-gray-600">Quantity</dt>
                <dd className="font-medium">{request.quantity} pcs</dd>
              </div>
              <div>
                <dt className="text-gray-600">Logo Type</dt>
                <dd className="font-medium capitalize">{request.logoType}</dd>
              </div>
              <div>
                <dt className="text-gray-600">Customer</dt>
                <dd className="font-medium">{request.user?.name}</dd>
              </div>
            </dl>
            <div className="mt-4">
              <dt className="text-gray-600 text-sm">Requirements</dt>
              <dd className="text-gray-900 bg-gray-50 p-3 rounded-lg">{request.requirements}</dd>
            </div>
          </div>

          {/* Quotation Form */}
          <div>
            <h3 className="font-semibold mb-3">Create Quotation</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Setup Fee (BDT)</label>
                <input
                  type="number"
                  value={quotation.setupFee}
                  onChange={(e) => setQuotation({ ...quotation, setupFee: parseInt(e.target.value) || 0 })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Per Unit Cost (BDT)</label>
                <input
                  type="number"
                  value={quotation.perUnitCost}
                  onChange={(e) => setQuotation({ ...quotation, perUnitCost: parseInt(e.target.value) || 0 })}
                  className="input-field"
                />
              </div>
            </div>
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
              <textarea
                value={quotation.notes}
                onChange={(e) => setQuotation({ ...quotation, notes: e.target.value })}
                className="input-field"
                rows={3}
              />
            </div>
            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
              <div className="flex justify-between text-lg font-bold">
                <span>Total Cost:</span>
                <span>{formatPrice(totalCost)}</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end space-x-3 pt-4 border-t">
            <button onClick={onClose} className="btn-secondary">Cancel</button>
            <button
              onClick={() => {
                if (!rejectionReason) {
                  alert('Please provide a rejection reason');
                  return;
                }
                handleReject();
              }}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
            >
              Reject
            </button>
            <button onClick={handleApprove} className="btn-primary">
              Send Quotation
            </button>
          </div>

          {/* Rejection Reason */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Rejection Reason (if rejecting)</label>
            <textarea
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              className="input-field"
              rows={2}
              placeholder="Explain why this request is being rejected..."
            />
          </div>
        </div>
      </div>
    </div>
  );
}
