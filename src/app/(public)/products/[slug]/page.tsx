'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/utils/helpers';
import { ReviewForm } from '@/components/product/ReviewForm';

interface Product {
  _id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  wholesalePrice?: number;
  minWholesaleQty?: number;
  images: string[];
  category: string;
  size: string;
  weight?: string;
  material: string;
  stock: number;
  sku: string;
  features: string[];
  isFeatured: boolean;
  isAvailable: boolean;
  customLogoAvailable: boolean;
  logoSetupFee?: number;
  rating: { average: number; count: number };
  tags: string[];
}

export default function ProductDetailPage() {
  const params = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [customLogoRequested, setCustomLogoRequested] = useState(false);
  const [customLogoDetails, setCustomLogoDetails] = useState('');
  const [addedToCart, setAddedToCart] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);

  useEffect(() => {
    if (params.slug) {
      fetchProduct(params.slug as string);
    }
  }, [params.slug]);

  const fetchProduct = async (slug: string) => {
    try {
      const res = await fetch(`/api/products/${slug}`);
      const data = await res.json();
      if (data.success) {
        setProduct(data.data.product);
      }
    } catch (error) {
      console.error('Fetch product error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (!product) return;

    const isWholesale = quantity >= (product.minWholesaleQty || 10);
    addToCart(
      {
        productId: product._id,
        name: product.name,
        price: product.price,
        wholesalePrice: product.wholesalePrice,
        size: product.size,
        minWholesaleQty: product.minWholesaleQty,
        customLogo: customLogoRequested ? { requested: true, details: customLogoDetails } : undefined,
      },
      quantity
    );
    
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-emerald-200 border-t-emerald-600 mx-auto mb-4"></div>
          <p className="text-gray-500 text-lg">Loading product details...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-6xl mb-4">😕</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
          <Link href="/products" className="btn-primary">Browse Products</Link>
        </div>
      </div>
    );
  }

  const isWholesale = quantity >= (product.minWholesaleQty || 10);
  const currentPrice = isWholesale && product.wholesalePrice ? product.wholesalePrice : product.price;

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center space-x-2 text-sm text-gray-500">
            <Link href="/" className="hover:text-emerald-600 transition-colors">Home</Link>
            <span>/</span>
            <Link href="/products" className="hover:text-emerald-600 transition-colors">Products</Link>
            <span>/</span>
            <span className="text-gray-900 font-medium">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Product Details */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Images */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              {/* Main Image */}
              <div className="aspect-square bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100">
                {product.images && product.images.length > 0 ? (
                  <Image
                    src={product.images[selectedImage]}
                    alt={product.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full text-9xl bg-gradient-to-br from-gray-50 to-gray-100">⚽</div>
                )}
              </div>

              {/* Thumbnails */}
              {product.images && product.images.length > 1 && (
                <div className="flex space-x-3 overflow-x-auto">
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                        selectedImage === index ? 'border-emerald-600 ring-2 ring-emerald-200' : 'border-gray-200'
                      }`}
                    >
                      <Image src={image} alt={`${product.name} ${index + 1}`} width={80} height={80} className="object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Product Info */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              {/* Header */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  {product.isFeatured && (
                    <span className="bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                      ⭐ Featured
                    </span>
                  )}
                  {product.wholesalePrice && (
                    <span className="bg-gradient-to-r from-emerald-500 to-green-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                      💰 Wholesale Available
                    </span>
                  )}
                  {product.customLogoAvailable && (
                    <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                      🎨 Custom Logo
                    </span>
                  )}
                </div>

                <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-3">{product.name}</h1>

                {/* Rating */}
                {product.rating && product.rating.count > 0 && (
                  <div className="flex items-center mb-4">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className={`h-5 w-5 ${i < Math.floor(product.rating.average) ? 'fill-current' : 'fill-none text-gray-300'}`} viewBox="0 0 20 20" fill="currentColor">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <span className="text-gray-600 ml-2">({product.rating.count} reviews)</span>
                  </div>
                )}

                <p className="text-gray-600 text-lg leading-relaxed">{product.description}</p>
              </div>

              {/* Price */}
              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-6 border border-emerald-100">
                <div className="flex items-baseline gap-3 mb-2">
                  <span className="text-5xl font-black text-gray-900">{formatPrice(currentPrice)}</span>
                  {isWholesale && product.wholesalePrice && (
                    <span className="bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-full">Wholesale Price</span>
                  )}
                </div>
                {product.wholesalePrice && !isWholesale && (
                  <p className="text-emerald-700 font-medium">
                    Wholesale price: {formatPrice(product.wholesalePrice)} (min {product.minWholesaleQty} pcs)
                  </p>
                )}
              </div>

              {/* Quantity */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-3">Quantity</label>
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-12 h-12 rounded-xl border-2 border-gray-300 flex items-center justify-center hover:border-emerald-600 hover:bg-emerald-50 transition-all text-xl font-bold"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-24 text-center border-2 border-gray-300 rounded-xl py-3 text-lg font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    min="1"
                  />
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-12 h-12 rounded-xl border-2 border-gray-300 flex items-center justify-center hover:border-emerald-600 hover:bg-emerald-50 transition-all text-xl font-bold"
                  >
                    +
                  </button>
                </div>
                {isWholesale && (
                  <p className="text-emerald-600 font-bold mt-3 flex items-center">
                    <svg className="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Wholesale pricing applied! Save {formatPrice((product.price - currentPrice) * quantity)}
                  </p>
                )}
              </div>

              {/* Custom Logo */}
              {product.customLogoAvailable && (
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-100">
                  <div className="flex items-center justify-between mb-4">
                    <label className="flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={customLogoRequested}
                        onChange={(e) => setCustomLogoRequested(e.target.checked)}
                        className="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                      <span className="ml-3 font-bold text-gray-900">Add Custom Logo</span>
                    </label>
                    {product.logoSetupFee && (
                      <span className="text-purple-700 font-bold">Setup: {formatPrice(product.logoSetupFee)}</span>
                    )}
                  </div>
                  {customLogoRequested && (
                    <textarea
                      value={customLogoDetails}
                      onChange={(e) => setCustomLogoDetails(e.target.value)}
                      placeholder="Describe your logo requirements (type, colors, size, placement, etc.)"
                      className="w-full px-4 py-3 border border-purple-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
                      rows={4}
                    />
                  )}
                </div>
              )}

              {/* Add to Cart */}
              <button
                onClick={handleAddToCart}
                disabled={!product.isAvailable || product.stock < quantity}
                className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-300 ${
                  addedToCart
                    ? 'bg-green-500 text-white'
                    : !product.isAvailable || product.stock < quantity
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : 'bg-emerald-600 text-white hover:bg-emerald-700 hover:shadow-lg hover:scale-105'
                }`}
              >
                {addedToCart ? '✓ Added to Cart!' : !product.isAvailable ? 'Out of Stock' : `Add to Cart - ${formatPrice(currentPrice * quantity)}`}
              </button>

              {/* Product Details */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 text-lg mb-4">Product Details</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 rounded-xl p-4">
                    <p className="text-xs text-gray-500 mb-1">Category</p>
                    <p className="font-bold text-gray-900">{product.category}</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-4">
                    <p className="text-xs text-gray-500 mb-1">Size</p>
                    <p className="font-bold text-gray-900">{product.size}</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-4">
                    <p className="text-xs text-gray-500 mb-1">Material</p>
                    <p className="font-bold text-gray-900">{product.material}</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-4">
                    <p className="text-xs text-gray-500 mb-1">SKU</p>
                    <p className="font-bold text-gray-900">{product.sku}</p>
                  </div>
                  {product.weight && (
                    <div className="bg-gray-50 rounded-xl p-4">
                      <p className="text-xs text-gray-500 mb-1">Weight</p>
                      <p className="font-bold text-gray-900">{product.weight}</p>
                    </div>
                  )}
                  <div className="bg-gray-50 rounded-xl p-4">
                    <p className="text-xs text-gray-500 mb-1">Stock</p>
                    <p className={`font-bold ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Features */}
              {product.features && product.features.length > 0 && (
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <h3 className="font-bold text-gray-900 text-lg mb-4">Key Features</h3>
                  <ul className="space-y-3">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <svg className="h-6 w-6 text-emerald-600 mr-3 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Write Review Section */}
      <section className="py-12 bg-white border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-4">
          {showReviewForm ? (
            <ReviewForm
              productId={product._id}
              productName={product.name}
              onSuccess={() => setShowReviewForm(false)}
              onClose={() => setShowReviewForm(false)}
            />
          ) : (
            <div className="text-center bg-gradient-to-r from-emerald-50 to-teal-50 rounded-3xl p-12 border border-emerald-100">
              <div className="text-6xl mb-4">⭐</div>
              <h3 className="text-2xl font-black text-gray-900 mb-3">Have you used this product?</h3>
              <p className="text-gray-600 mb-6 text-lg">Share your experience with other customers</p>
              <button onClick={() => setShowReviewForm(true)} className="btn-primary">
                Write a Review
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
