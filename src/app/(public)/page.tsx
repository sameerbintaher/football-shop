'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ProductGrid } from '@/components/product';
import { IProduct } from '@/models';

interface Review {
  _id: string;
  userName: string;
  rating: number;
  title: string;
  content: string;
  isVerifiedPurchase: boolean;
  createdAt: string;
}

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState<Partial<IProduct>[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [loadingReviews, setLoadingReviews] = useState(true);

  useEffect(() => {
    // Fetch featured products
    const fetchProducts = async () => {
      try {
        const res = await fetch('/api/products?featured=true&limit=4');
        const data = await res.json();
        if (data.success) {
          setFeaturedProducts(data.data.products);
        }
      } catch (error) {
        console.error('Fetch products error:', error);
      } finally {
        setLoadingProducts(false);
      }
    };

    // Fetch reviews
    const fetchReviews = async () => {
      try {
        const res = await fetch('/api/reviews?limit=3');
        const data = await res.json();
        if (data.success) {
          setReviews(data.data.reviews);
        }
      } catch (error) {
        console.error('Fetch reviews error:', error);
      } finally {
        setLoadingReviews(false);
      }
    };

    fetchProducts();
    fetchReviews();
  }, []);

  return (
    <div className="bg-white">
      {/* Hero Section - Clean & Modern */}
      <section className="relative bg-gradient-to-br from-emerald-600 via-green-600 to-teal-700 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }} />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-white text-sm font-medium mb-6">
                ⚽ Premium Quality Footballs
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6">
                Play Like a
                <span className="block text-yellow-300">Champion</span>
              </h1>
              <p className="text-xl text-white/90 mb-8 leading-relaxed">
                Premium footballs imported directly from China factory. 
                Wholesale prices • Custom logo • Nationwide delivery across Bangladesh
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/products"
                  className="inline-flex items-center px-8 py-4 bg-white text-emerald-700 font-bold text-lg rounded-full hover:bg-yellow-300 hover:text-emerald-800 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  Shop Now →
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center px-8 py-4 border-2 border-white/50 text-white font-bold text-lg rounded-full hover:bg-white/10 transition-all duration-300"
                >
                  Learn More
                </Link>
              </div>
              
              {/* Trust Indicators */}
              <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-white/20">
                <div className="text-center">
                  <div className="text-3xl font-bold text-white">50K+</div>
                  <div className="text-white/70 text-sm">Balls Sold</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white">500+</div>
                  <div className="text-white/70 text-sm">Happy Customers</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white">100%</div>
                  <div className="text-white/70 text-sm">Quality Guarantee</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hidden md:block"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-white/10 rounded-full blur-3xl"></div>
                <div className="relative bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
                  <div className="text-[180px] leading-none text-center select-none animate-bounce" style={{ animationDuration: '3s' }}>
                    ⚽
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
              Why Choose Us
            </h2>
            <p className="text-xl text-gray-600">Everything you need for your football journey</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: '🏭', title: 'Direct Import', desc: 'Factory direct pricing without middlemen' },
              { icon: '✅', title: 'Quality Guaranteed', desc: 'Every ball inspected for premium quality' },
              { icon: '💰', title: 'Wholesale Prices', desc: 'Up to 15% discount on bulk orders' },
              { icon: '🎨', title: 'Custom Logo', desc: 'Personalize with your team or brand logo' },
              { icon: '🚚', title: 'Fast Delivery', desc: 'Nationwide shipping across Bangladesh' },
              { icon: '💳', title: 'Easy Payment', desc: 'bKash, Nagad, COD & Bank Transfer' },
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
              Featured Products
            </h2>
            <p className="text-xl text-gray-600">Our best-selling footballs</p>
          </div>
          
          {loadingProducts ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto"></div>
              <p className="text-gray-500 mt-4">Loading products...</p>
            </div>
          ) : featuredProducts.length > 0 ? (
            <>
              <ProductGrid products={featuredProducts} columns={4} />
              <div className="text-center mt-12">
                <Link
                  href="/products"
                  className="inline-block px-10 py-4 bg-emerald-600 text-white font-bold text-lg rounded-full hover:bg-emerald-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  View All Products →
                </Link>
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 mb-4">No featured products available</p>
              <Link href="/products" className="text-emerald-600 hover:text-emerald-700 font-medium">
                Browse all products →
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Wholesale Section */}
      <section className="py-20 bg-gradient-to-r from-emerald-600 to-teal-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h2 className="text-4xl md:text-5xl font-black mb-6">
                Wholesale & Bulk Orders
              </h2>
              <p className="text-xl text-white/90 mb-8">
                Get amazing discounts on bulk purchases. Perfect for sports shops, schools, clubs, and tournament organizers.
              </p>
              <div className="space-y-4 mb-8">
                {[
                  { qty: '10-19 pcs', discount: '3% OFF', color: 'bg-white/20' },
                  { qty: '20-49 pcs', discount: '5% OFF', color: 'bg-white/30' },
                  { qty: '50-99 pcs', discount: '10% OFF', color: 'bg-white/40' },
                  { qty: '100+ pcs', discount: '15% OFF', color: 'bg-white/50' },
                ].map((tier) => (
                  <div key={tier.qty} className={`${tier.color} backdrop-blur-sm rounded-xl p-4 flex justify-between items-center`}>
                    <span className="font-semibold">{tier.qty}</span>
                    <span className="font-bold text-yellow-300">{tier.discount}</span>
                  </div>
                ))}
              </div>
              <Link href="/products" className="inline-block px-8 py-4 bg-white text-emerald-700 font-bold text-lg rounded-full hover:bg-yellow-300 transition-all duration-300">
                Browse Wholesale →
              </Link>
            </div>
            <div className="text-center">
              <div className="text-[150px] leading-none select-none">⚽</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
              Customer Reviews
            </h2>
            <p className="text-xl text-gray-600">Real feedback from verified buyers</p>
          </div>

          {loadingReviews ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto"></div>
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-8">
              {reviews.map((review, i) => (
                <motion.div
                  key={review._id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100"
                >
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-teal-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                      {review.userName.charAt(0)}
                    </div>
                    <div className="ml-4">
                      <div className="font-semibold text-gray-900">{review.userName}</div>
                      {review.isVerifiedPurchase && (
                        <div className="text-xs text-green-600 flex items-center">
                          ✓ Verified Buyer
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex mb-3">
                    {[...Array(5)].map((_, j) => (
                      <span key={j} className="text-xl">
                        {j < review.rating ? '⭐' : '☆'}
                      </span>
                    ))}
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{review.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{review.content}</p>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            Ready to Kick Off?
          </h2>
          <p className="text-xl text-gray-400 mb-8">
            Browse our collection of premium footballs and place your order today.
            <br />
            Free delivery on orders over ৳5000 in Dhaka!
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/products"
              className="px-10 py-4 bg-emerald-600 text-white font-bold text-lg rounded-full hover:bg-emerald-700 transition-all duration-300"
            >
              Shop Now
            </Link>
            <a
              href="tel:+8801234567890"
              className="px-10 py-4 border-2 border-white/50 text-white font-bold text-lg rounded-full hover:bg-white/10 transition-all duration-300"
            >
              📞 Call Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
