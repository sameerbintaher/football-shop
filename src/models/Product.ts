import mongoose, { Document, Schema } from 'mongoose';

export interface IProduct extends Document {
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
  rating: {
    average: number;
    count: number;
  };
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

const productSchema = new Schema<IProduct>(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      maxlength: [2000, 'Description cannot exceed 2000 characters'],
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
    },
    wholesalePrice: {
      type: Number,
      min: [0, 'Wholesale price cannot be negative'],
    },
    minWholesaleQty: {
      type: Number,
      default: 10,
      min: [1, 'Minimum wholesale quantity must be at least 1'],
    },
    images: {
      type: [String],
      default: [],
    },
    category: {
      type: String,
      required: true,
      enum: ['Match Ball', 'Training Ball', 'Street Ball', 'Futsal Ball', 'Mini Ball', 'Promotional Ball'],
    },
    size: {
      type: String,
      required: true,
      enum: ['Size 1', 'Size 2', 'Size 3', 'Size 4', 'Size 5'],
    },
    weight: {
      type: String,
    },
    material: {
      type: String,
      required: true,
      enum: ['PU Leather', 'PVC', 'TPU', 'Genuine Leather', 'Rubber', 'Machine Stitched'],
    },
    stock: {
      type: Number,
      required: true,
      default: 0,
      min: [0, 'Stock cannot be negative'],
    },
    sku: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
    },
    features: {
      type: [String],
      default: [],
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
    customLogoAvailable: {
      type: Boolean,
      default: true,
    },
    logoSetupFee: {
      type: Number,
      default: 500,
    },
    rating: {
      average: {
        type: Number,
        default: 0,
        min: 0,
        max: 5,
      },
      count: {
        type: Number,
        default: 0,
      },
    },
    tags: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

// Index for better query performance
productSchema.index({ slug: 1 });
productSchema.index({ category: 1 });
productSchema.index({ isFeatured: 1 });
productSchema.index({ isAvailable: 1 });

const Product = mongoose.models.Product || mongoose.model<IProduct>('Product', productSchema);

export default Product;
