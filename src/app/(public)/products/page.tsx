'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { formatPrice } from '@/utils/helpers';
import { useCart } from '@/context/CartContext';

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

const CATEGORIES = [
  { name: 'All', value: '' },
  { name: 'Match Ball', value: 'Match Ball' },
  { name: 'Training Ball', value: 'Training Ball' },
  { name: 'Street Ball', value: 'Street Ball' },
  { name: 'Futsal Ball', value: 'Futsal Ball' },
  { name: 'Mini Ball', value: 'Mini Ball' },
  { name: 'Promotional', value: 'Promotional Ball' },
];

const SORT_OPTIONS = [
  { name: 'Default', value: '' },
  { name: 'Price: Low to High', value: 'price_asc' },
  { name: 'Price: High to Low', value: 'price_desc' },
  { name: 'Name: A-Z', value: 'name' },
  { name: 'Best Rated', value: 'rating' },
];

export default function ProductsPage() {
  const { addToCart } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortBy, setSortBy] = useState('');
  const [priceRange, setPriceRange] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [addedToCart, setAddedToCart] = useState<string | null>(null);

  useEffect(() => {
    console.log('Fetching products with sortBy:', sortBy);
    fetchProducts();
  }, [selectedCategory, sortBy, priceRange]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (selectedCategory) params.set('category', selectedCategory);
      if (sortBy) {
        params.set('sortBy', sortBy);
        console.log('Adding sortBy param:', sortBy);
      }
      if (priceRange) {
        const [min, max] = priceRange.split('-');
        if (min) params.set('minPrice', min);
        if (max) params.set('maxPrice', max);
      }

      const url = `/api/products?${params}`;
      console.log('Fetching URL:', url);
      const res = await fetch(url);
      const data = await res.json();
      if (data.success) {
        setProducts(data.data.products);
        console.log('Products loaded:', data.data.products.length);
      }
    } catch (error) {
      console.error('Fetch products error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (product: Product, e: React.MouseEvent) => {
    e.preventDefault();
    addToCart({
      productId: product._id,
      name: product.name,
      price: product.price,
      wholesalePrice: product.wholesalePrice,
      size: product.size,
      minWholesaleQty: product.minWholesaleQty,
    }, 1);
    
    setAddedToCart(product._id);
    setTimeout(() => setAddedToCart(null), 2000);
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-emerald-600 via-green-600 to-teal-700 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '32px 32px'
          }} />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="inline-block bg-white/20 backdrop-blur-sm px-6 py-2 rounded-full text-white text-sm font-semibold mb-6">
              ⚽ Premium Quality Footballs
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight">
              Shop Our Collection
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Import directly from China factory. Quality footballs for retail and wholesale with custom logo options.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="sticky top-16 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Search */}
            <div className="relative flex-grow max-w-md">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
              <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap items-center gap-3">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white min-w-[160px]"
              >
                {CATEGORIES.map(cat => (
                  <option key={cat.value} value={cat.value}>{cat.name}</option>
                ))}
              </select>

              <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white min-w-[160px]"
              >
                <option value="">All Prices</option>
                <option value="0-500">Under ৳500</option>
                <option value="500-1000">৳500 - ৳1000</option>
                <option value="1000-2000">৳1000 - ৳2000</option>
                <option value="2000-5000">৳2000 - ৳5000</option>
                <option value="5000-">Above ৳5000</option>
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white min-w-[160px]"
              >
                {SORT_OPTIONS.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.name}</option>
                ))}
              </select>

              {(selectedCategory || priceRange || sortBy || searchQuery) && (
                <button
                  onClick={() => {
                    setSelectedCategory('');
                    setPriceRange('');
                    setSortBy('');
                    setSearchQuery('');
                  }}
                  className="px-4 py-3 text-sm font-medium text-gray-600 hover:text-gray-900 underline"
                >
                  Clear all
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="text-center py-20">
              <div className="animate-spin rounded-full h-16 w-16 border-4 border-emerald-200 border-t-emerald-600 mx-auto mb-4"></div>
              <p className="text-gray-500 text-lg">Loading products...</p>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">No products found</h3>
              <p className="text-gray-600 mb-6">Try adjusting your search or filters</p>
              <button
                onClick={() => {
                  setSelectedCategory('');
                  setPriceRange('');
                  setSortBy('');
                  setSearchQuery('');
                }}
                className="btn-primary"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <>
              <div className="flex justify-between items-center mb-8">
                <p className="text-gray-600">
                  Showing <span className="font-bold text-emerald-600">{filteredProducts.length}</span> products
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((product, index) => (
                  <ProductCard
                    key={product._id}
                    product={product}
                    index={index}
                    onAddToCart={handleAddToCart}
                    addedToCart={addedToCart === product._id}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-purple-600 via-pink-600 to-red-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="text-5xl mb-4">🎨</div>
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
            Need Custom Logo Printing?
          </h2>
          <p className="text-white/90 mb-8 text-lg">
            Personalize your footballs with your team or brand logo. Minimum 10 pieces required.
          </p>
          <Link
            href="/dashboard/logo-requests"
            className="inline-block px-8 py-4 bg-white text-purple-700 font-bold text-lg rounded-full hover:bg-yellow-300 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Request Custom Logo →
          </Link>
        </div>
      </section>
    </div>
  );
}

// Product Card Component
function ProductCard({ 
  product, 
  index, 
  onAddToCart,
  addedToCart 
}: { 
  product: Product; 
  index: number;
  onAddToCart: (product: Product, e: React.MouseEvent) => void;
  addedToCart: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100"
    >
      {/* Image Container */}
      <Link href={`/products/${product.slug}`}>
        <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
          {product.images && product.images.length > 0 ? (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            />
          ) : (
            <div className="flex items-center justify-center h-full text-7xl">⚽</div>
          )}

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.isFeatured && (
              <span className="bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                ⭐ Featured
              </span>
            )}
            {product.wholesalePrice && (
              <span className="bg-gradient-to-r from-emerald-500 to-green-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                💰 Wholesale
              </span>
            )}
            {product.customLogoAvailable && (
              <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                🎨 Custom
              </span>
            )}
          </div>

          {/* Out of Stock */}
          {!product.isAvailable && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span className="bg-white text-gray-900 font-bold px-4 py-2 rounded-full">Out of Stock</span>
            </div>
          )}
        </div>
      </Link>

      {/* Content */}
      <div className="p-4">
        <Link href={`/products/${product.slug}`}>
          <h3 className="font-bold text-gray-900 text-base mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Category Tags */}
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-md">{product.size}</span>
          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-md">{product.category}</span>
        </div>

        {/* Rating */}
        {product.rating && product.rating.count > 0 && (
          <div className="flex items-center mb-3">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className={`h-4 w-4 ${i < Math.floor(product.rating.average) ? 'fill-current' : 'fill-none text-gray-300'}`} viewBox="0 0 20 20" fill="currentColor">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-xs text-gray-500 ml-2">({product.rating.count})</span>
          </div>
        )}

        {/* Price */}
        <div className="mb-3">
          <span className="text-2xl font-black text-gray-900">{formatPrice(product.price)}</span>
          {product.wholesalePrice && (
            <div className="text-xs text-emerald-600 font-bold">
              {formatPrice(product.wholesalePrice)} <span className="text-gray-500 font-normal">/ wholesale</span>
            </div>
          )}
        </div>

        {/* Min Order */}
        {product.minWholesaleQty && (
          <p className="text-xs text-gray-500 mb-4 pb-3 border-t border-gray-100">
            Min order: <span className="font-bold text-emerald-600">{product.minWholesaleQty} pcs</span>
          </p>
        )}

        {/* Add to Cart Button */}
        <button
          onClick={(e) => onAddToCart(product, e)}
          disabled={!product.isAvailable}
          className={`w-full py-3 rounded-xl font-bold text-sm transition-all duration-300 ${
            addedToCart
              ? 'bg-green-500 text-white'
              : product.isAvailable
              ? 'bg-emerald-600 text-white hover:bg-emerald-700 hover:shadow-lg'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          {addedToCart ? '✓ Added!' : product.isAvailable ? 'Add to Cart' : 'Out of Stock'}
        </button>
      </div>
    </motion.div>
  );
}
