import Link from 'next/link';
import Image from 'next/image';
import { IProduct } from '@/models';
import { formatPrice } from '@/utils/helpers';
import { StarIcon } from '@/components/ui/icons';

interface ProductCardProps {
  product: IProduct;
}

export function ProductCard({ product }: ProductCardProps) {
  const isWholesale = product.minWholesaleQty && product.minWholesaleQty > 0;

  return (
    <Link href={`/products/${product.slug}`} className="group">
      <div className="card hover:shadow-lg transition-shadow duration-300">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-gray-100">
          {product.images && product.images.length > 0 ? (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            />
          ) : (
            <div className="flex items-center justify-center h-full text-gray-400">
              <span className="text-4xl">⚽</span>
            </div>
          )}
          
          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {product.isFeatured && (
              <span className="bg-accent-600 text-white text-xs font-medium px-2 py-1 rounded">
                Featured
              </span>
            )}
            {isWholesale && (
              <span className="bg-primary-600 text-white text-xs font-medium px-2 py-1 rounded">
                Wholesale
              </span>
            )}
            {product.customLogoAvailable && (
              <span className="bg-purple-600 text-white text-xs font-medium px-2 py-1 rounded">
                Custom Logo
              </span>
            )}
          </div>

          {/* Stock Badge */}
          {!product.isAvailable && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span className="bg-white text-gray-900 font-semibold px-4 py-2 rounded-lg">
                Out of Stock
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors line-clamp-2 mb-1">
            {product.name}
          </h3>
          
          <p className="text-sm text-gray-500 mb-2">{product.size} • {product.category}</p>

          {/* Rating */}
          {product.rating && product.rating.count > 0 && (
            <div className="flex items-center mb-2">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <StarIcon
                    key={i}
                    className={`h-4 w-4 ${
                      i < Math.floor(product.rating.average)
                        ? 'fill-current'
                        : 'fill-none'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs text-gray-500 ml-1">
                ({product.rating.count})
              </span>
            </div>
          )}

          {/* Price */}
          <div className="flex items-center justify-between">
            <div>
              <span className="text-lg font-bold text-gray-900">
                {formatPrice(product.price)}
              </span>
              {product.wholesalePrice && (
                <span className="text-xs text-gray-500 ml-1">
                  ({formatPrice(product.wholesalePrice)} wholesale)
                </span>
              )}
            </div>
          </div>

          {/* Min Order */}
          {isWholesale && (
            <p className="text-xs text-gray-500 mt-1">
              Min order: {product.minWholesaleQty} pcs
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}
