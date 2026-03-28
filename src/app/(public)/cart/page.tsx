'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useCart } from '@/context/CartContext';
import { formatPrice, DELIVERY_CHARGES } from '@/utils/helpers';
import { useState } from 'react';

export default function CartPage() {
  const { items, updateQuantity, removeFromCart, subtotal, getWholesaleDiscount, getTotal, clearCart } = useCart();
  const [selectedDivision, setSelectedDivision] = useState('Dhaka');

  const wholesaleDiscount = getWholesaleDiscount();
  const deliveryCharge = DELIVERY_CHARGES[selectedDivision] || 150;
  const total = getTotal() + deliveryCharge;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-20">
        <div className="text-center max-w-md px-4">
          <div className="text-8xl mb-6">🛒</div>
          <h1 className="text-3xl font-black text-gray-900 mb-4">Your cart is empty</h1>
          <p className="text-gray-600 mb-8 text-lg">Looks like you haven&apos;t added anything to your cart yet.</p>
          <Link href="/products" className="inline-block px-8 py-4 bg-emerald-600 text-white font-bold text-lg rounded-full hover:bg-emerald-700 transition-all duration-300 shadow-lg hover:shadow-xl">
            Start Shopping →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-2">Shopping Cart</h1>
          <p className="text-gray-600 text-lg">{items.length} item{items.length > 1 ? 's' : ''} in your cart</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item, index) => {
              const isWholesale = item.quantity >= (item.minWholesaleQty || 10);
              const unitPrice = isWholesale && item.wholesalePrice ? item.wholesalePrice : item.price;

              return (
                <motion.div
                  key={item.productId}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-center gap-6">
                    {/* Image */}
                    <div className="w-24 h-24 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl overflow-hidden flex-shrink-0 border border-gray-200">
                      {item.image ? (
                        <Image src={item.image} alt={item.name} width={96} height={96} className="object-cover" />
                      ) : (
                        <div className="flex items-center justify-center h-full text-4xl">⚽</div>
                      )}
                    </div>

                    {/* Details */}
                    <div className="flex-grow">
                      <h3 className="font-bold text-gray-900 text-lg mb-1">{item.name}</h3>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-md">{item.size}</span>
                        {isWholesale && (
                          <span className="text-xs bg-emerald-100 text-emerald-700 font-bold px-2 py-1 rounded-full">
                            Wholesale Price
                          </span>
                        )}
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                          className="w-8 h-8 rounded-lg border border-gray-300 flex items-center justify-center hover:border-emerald-600 hover:bg-emerald-50 transition-all font-bold"
                        >
                          -
                        </button>
                        <span className="w-12 text-center font-bold text-lg">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          className="w-8 h-8 rounded-lg border border-gray-300 flex items-center justify-center hover:border-emerald-600 hover:bg-emerald-50 transition-all font-bold"
                        >
                          +
                        </button>
                      </div>

                      {/* Custom Logo Info */}
                      {item.customLogo?.requested && (
                        <div className="mt-3 text-sm text-purple-600 bg-purple-50 rounded-lg p-3">
                          <p className="font-bold mb-1">🎨 Custom Logo Requested</p>
                          {item.customLogo.details && (
                            <p className="text-purple-700">{item.customLogo.details}</p>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Price & Remove */}
                    <div className="text-right">
                      <p className="text-2xl font-black text-gray-900 mb-1">{formatPrice(unitPrice * item.quantity)}</p>
                      {isWholesale && item.wholesalePrice && (
                        <p className="text-xs text-gray-500 line-through">{formatPrice(item.price * item.quantity)}</p>
                      )}
                      <button
                        onClick={() => removeFromCart(item.productId)}
                        className="mt-3 text-red-500 hover:text-red-700 font-medium text-sm transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}

            {/* Clear Cart */}
            <div className="flex justify-between items-center">
              <Link href="/products" className="text-emerald-600 hover:text-emerald-700 font-medium flex items-center">
                <svg className="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Continue Shopping
              </Link>
              <button
                onClick={clearCart}
                className="text-red-500 hover:text-red-700 font-medium text-sm"
              >
                Clear All Items
              </button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sticky top-24"
            >
              <h2 className="text-2xl font-black text-gray-900 mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6">
                {/* Subtotal */}
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-bold text-gray-900">{formatPrice(subtotal)}</span>
                </div>

                {/* Wholesale Discount */}
                {wholesaleDiscount > 0 && (
                  <div className="flex justify-between items-center text-emerald-600 bg-emerald-50 rounded-xl p-3">
                    <span className="font-medium">Wholesale Discount</span>
                    <span className="font-bold">-{formatPrice(wholesaleDiscount)}</span>
                  </div>
                )}

                {/* Delivery Charge */}
                <div className="border-t border-gray-200 pt-4">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Delivery Location</label>
                  <select
                    value={selectedDivision}
                    onChange={(e) => setSelectedDivision(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 mb-3"
                  >
                    {Object.keys(DELIVERY_CHARGES).map((division) => (
                      <option key={division} value={division}>{division}</option>
                    ))}
                  </select>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Delivery Charge</span>
                    <span className={`font-bold ${deliveryCharge === 0 ? 'text-emerald-600' : 'text-gray-900'}`}>
                      {deliveryCharge === 0 ? 'FREE' : formatPrice(deliveryCharge)}
                    </span>
                  </div>
                  {subtotal > 5000 && (
                    <p className="text-xs text-emerald-600 font-bold mt-2 flex items-center">
                      <svg className="h-4 w-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Free delivery on orders over ৳5000!
                    </p>
                  )}
                </div>
              </div>

              {/* Total */}
              <div className="border-t-2 border-gray-200 pt-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold text-gray-900">Total</span>
                  <span className="text-3xl font-black text-emerald-600">{formatPrice(total)}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <Link
                href="/checkout"
                className="block w-full py-4 bg-emerald-600 text-white text-center font-bold text-lg rounded-xl hover:bg-emerald-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
              >
                Proceed to Checkout →
              </Link>

              {/* Trust Badges */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="grid grid-cols-2 gap-4 text-xs text-gray-600">
                  <div className="flex items-center">
                    <svg className="h-5 w-5 text-emerald-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    Secure Checkout
                  </div>
                  <div className="flex items-center">
                    <svg className="h-5 w-5 text-emerald-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                    </svg>
                    Safe Payment
                  </div>
                  <div className="flex items-center">
                    <svg className="h-5 w-5 text-emerald-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Quality Guarantee
                  </div>
                  <div className="flex items-center">
                    <svg className="h-5 w-5 text-emerald-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Fast Delivery
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
