import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="section-title">About Football Shop BD</h1>
          <p className="section-subtitle">Your trusted partner for quality footballs in Bangladesh</p>
        </div>

        {/* Story */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Story</h2>
          <p className="text-gray-600 mb-4">
            Football Shop BD was founded with a simple mission: to provide Bangladesh with access to 
            high-quality footballs at affordable prices. We import directly from certified factories 
            in China, cutting out middlemen to offer the best value to our customers.
          </p>
          <p className="text-gray-600 mb-4">
            Whether you&apos;re a professional player, a weekend enthusiast, a school looking for 
            sports equipment, or a business wanting branded promotional items, we have the right 
            footballs for you.
          </p>
          <p className="text-gray-600">
            Our commitment to quality and customer satisfaction has made us a trusted name in 
            Bangladesh&apos;s sports equipment market.
          </p>
        </div>

        {/* Why Choose Us */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Why Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="text-4xl mb-4">🏭</div>
              <h3 className="font-semibold text-gray-900 mb-2">Direct from Factory</h3>
              <p className="text-gray-600 text-sm">
                We import directly from certified manufacturers, ensuring quality control and 
                competitive pricing without middleman markups.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="text-4xl mb-4">✅</div>
              <h3 className="font-semibold text-gray-900 mb-2">Quality Guaranteed</h3>
              <p className="text-gray-600 text-sm">
                Every product is inspected for quality before shipping. We stand behind our products 
                with a satisfaction guarantee.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="text-4xl mb-4">💰</div>
              <h3 className="font-semibold text-gray-900 mb-2">Wholesale Prices</h3>
              <p className="text-gray-600 text-sm">
                Special wholesale pricing for bulk orders. Perfect for shops, schools, clubs, and 
                tournament organizers.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="text-4xl mb-4">🎨</div>
              <h3 className="font-semibold text-gray-900 mb-2">Custom Logo Services</h3>
              <p className="text-gray-600 text-sm">
                Personalize your footballs with your team logo, brand, or custom design. Professional 
                quality printing available.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="text-4xl mb-4">🚚</div>
              <h3 className="font-semibold text-gray-900 mb-2">Nationwide Delivery</h3>
              <p className="text-gray-600 text-sm">
                Fast and reliable delivery across all divisions in Bangladesh. Free delivery on 
                orders over ৳5000 in Dhaka.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="text-4xl mb-4">💬</div>
              <h3 className="font-semibold text-gray-900 mb-2">Local Support</h3>
              <p className="text-gray-600 text-sm">
                Based in Bangladesh, we understand local needs and provide responsive customer 
                support in your language.
              </p>
            </div>
          </div>
        </div>

        {/* Product Categories */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Our Products</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-3xl mb-2">⚽</div>
              <h3 className="font-medium text-gray-900">Match Balls</h3>
              <p className="text-sm text-gray-500">FIFA Quality Pro</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-3xl mb-2">🎯</div>
              <h3 className="font-medium text-gray-900">Training Balls</h3>
              <p className="text-sm text-gray-500">Durable & Affordable</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-3xl mb-2">🏙️</div>
              <h3 className="font-medium text-gray-900">Street Balls</h3>
              <p className="text-sm text-gray-500">Extra Durable</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-3xl mb-2">🏟️</div>
              <h3 className="font-medium text-gray-900">Futsal Balls</h3>
              <p className="text-sm text-gray-500">Low Bounce</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-3xl mb-2">👶</div>
              <h3 className="font-medium text-gray-900">Mini Balls</h3>
              <p className="text-sm text-gray-500">For Kids</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-3xl mb-2">🏷️</div>
              <h3 className="font-medium text-gray-900">Promotional</h3>
              <p className="text-sm text-gray-500">Custom Branding</p>
            </div>
          </div>
        </div>

        {/* Contact */}
        <div className="bg-primary-600 text-white rounded-xl p-6 md:p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Get in Touch</h2>
          <p className="text-primary-100 mb-6">
            Have questions about our products or want to place a bulk order? We&apos;re here to help!
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/products" className="btn-primary bg-white text-primary-700 hover:bg-primary-50">
              Browse Products
            </Link>
            <a href="tel:+8801234567890" className="btn-outline border-white text-white hover:bg-white hover:text-primary-700">
              Call Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
