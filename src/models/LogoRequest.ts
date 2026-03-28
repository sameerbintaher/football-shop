import mongoose, { Document, Schema } from 'mongoose';

export interface ILogoRequest extends Document {
  user: mongoose.Types.ObjectId;
  productName: string;
  productId?: mongoose.Types.ObjectId;
  quantity: number;
  logoType: 'embossed' | 'printed' | 'both';
  logoFiles: string[];
  requirements: string;
  preferredSize: string;
  preferredColor: string;
  deadline?: Date;
  status: 'pending' | 'reviewing' | 'quoted' | 'approved' | 'in_production' | 'completed' | 'rejected';
  quotation?: {
    setupFee: number;
    perUnitCost: number;
    totalCost: number;
    notes: string;
    validUntil: Date;
  };
  adminNotes?: string;
  approvedAt?: Date;
  rejectedAt?: Date;
  rejectionReason?: string;
  completedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const logoRequestSchema = new Schema<ILogoRequest>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    productName: {
      type: String,
      required: true,
    },
    productId: {
      type: Schema.Types.ObjectId,
      ref: 'Product',
    },
    quantity: {
      type: Number,
      required: true,
      min: [10, 'Minimum quantity for custom logo is 10'],
    },
    logoType: {
      type: String,
      required: true,
      enum: ['embossed', 'printed', 'both'],
    },
    logoFiles: {
      type: [String],
      default: [],
    },
    requirements: {
      type: String,
      required: true,
      maxlength: [1000, 'Requirements cannot exceed 1000 characters'],
    },
    preferredSize: {
      type: String,
      enum: ['Small (2-3 cm)', 'Medium (4-5 cm)', 'Large (6-8 cm)', 'Custom'],
      default: 'Medium (4-5 cm)',
    },
    preferredColor: {
      type: String,
      default: 'As per logo',
    },
    deadline: Date,
    status: {
      type: String,
      enum: ['pending', 'reviewing', 'quoted', 'approved', 'in_production', 'completed', 'rejected'],
      default: 'pending',
    },
    quotation: {
      setupFee: Number,
      perUnitCost: Number,
      totalCost: Number,
      notes: String,
      validUntil: Date,
    },
    adminNotes: String,
    approvedAt: Date,
    rejectedAt: Date,
    rejectionReason: String,
    completedAt: Date,
  },
  {
    timestamps: true,
  }
);

// Index for better query performance
logoRequestSchema.index({ user: 1, createdAt: -1 });
logoRequestSchema.index({ status: 1 });

const LogoRequest = mongoose.models.LogoRequest || mongoose.model<ILogoRequest>('LogoRequest', logoRequestSchema);

export default LogoRequest;
