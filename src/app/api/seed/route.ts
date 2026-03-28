import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import User from '@/models/User';
import Product from '@/models/Product';
import Review from '@/models/Review';
import bcrypt from 'bcryptjs';

const sampleProducts = [
  {
    name: 'AeroPro Elite Match Ball',
    slug: 'aeropro-elite-match-ball',
    description: 'Professional match ball with FIFA Quality Pro certification. Perfect for official matches and tournaments.',
    price: 1800,
    wholesalePrice: 1500,
    minWholesaleQty: 10,
    category: 'Match Ball',
    size: 'Size 5',
    weight: '420-445g',
    material: 'PU Leather',
    stock: 100,
    sku: 'FIFA-MATCH-001',
    features: ['FIFA Quality Pro certified', 'Thermal-bonded seamless surface', 'Butyl bladder for air retention'],
    isFeatured: true,
    isAvailable: true,
    customLogoAvailable: true,
    logoSetupFee: 500,
    rating: { average: 4.8, count: 24 },
    tags: ['fifa', 'match ball', 'professional'],
  },
  {
    name: 'TrainMax Durable Training Ball',
    slug: 'trainmax-durable-training-ball',
    description: 'Durable training ball designed for daily practice sessions. Machine-stitched construction ensures longevity.',
    price: 1200,
    wholesalePrice: 900,
    minWholesaleQty: 20,
    category: 'Training Ball',
    size: 'Size 5',
    weight: '410-430g',
    material: 'PVC',
    stock: 250,
    sku: 'TRN-PREM-001',
    features: ['Machine-stitched durability', 'High-quality PVC cover', 'Latex bladder'],
    isFeatured: true,
    isAvailable: true,
    customLogoAvailable: true,
    logoSetupFee: 400,
    rating: { average: 4.5, count: 18 },
    tags: ['training', 'practice', 'durable'],
  },
  {
    name: 'StreetForce Urban Ball',
    slug: 'streetforce-urban-ball',
    description: 'Extra durable street football designed for rough surfaces. Reinforced outer layer withstands concrete play.',
    price: 900,
    wholesalePrice: 700,
    minWholesaleQty: 20,
    category: 'Street Ball',
    size: 'Size 5',
    weight: '400-420g',
    material: 'Rubber',
    stock: 200,
    sku: 'STR-PRO-001',
    features: ['Extra durable rubber', 'Reinforced outer layer', 'All-weather performance'],
    isFeatured: true,
    isAvailable: true,
    customLogoAvailable: true,
    logoSetupFee: 350,
    rating: { average: 4.3, count: 32 },
    tags: ['street', 'outdoor', 'durable'],
  },
  {
    name: 'FutsalPro Low Bounce Ball',
    slug: 'futsalpro-low-bounce-ball',
    description: 'Low bounce futsal ball designed for indoor courts. FIFA Quality approved for official futsal matches.',
    price: 1300,
    wholesalePrice: 1000,
    minWholesaleQty: 10,
    category: 'Futsal Ball',
    size: 'Size 4',
    weight: '400-440g',
    material: 'PU Leather',
    stock: 80,
    sku: 'FUT-IND-001',
    features: ['Low bounce design', 'FIFA Quality approved', 'Soft touch PU surface'],
    isFeatured: true,
    isAvailable: true,
    customLogoAvailable: true,
    logoSetupFee: 400,
    rating: { average: 4.6, count: 15 },
    tags: ['futsal', 'indoor', 'fifa'],
  },
  {
    name: 'MiniKick Skill Ball',
    slug: 'minikick-skill-ball',
    description: 'Size 3 mini football perfect for children and skills training. Lightweight and easy to control.',
    price: 500,
    wholesalePrice: 350,
    minWholesaleQty: 30,
    category: 'Mini Ball',
    size: 'Size 3',
    weight: '300-320g',
    material: 'PVC',
    stock: 150,
    sku: 'MIN-KID-001',
    features: ['Perfect for kids aged 6-10', 'Lightweight design', 'Easy to control'],
    isFeatured: false,
    isAvailable: true,
    customLogoAvailable: true,
    logoSetupFee: 300,
    rating: { average: 4.4, count: 28 },
    tags: ['kids', 'mini', 'youth'],
  },
  {
    name: 'BrandBoost Promo Ball',
    slug: 'brandboost-promo-ball',
    description: 'High-quality promotional football ideal for corporate events and brand marketing. Excellent for logo printing.',
    price: 700,
    wholesalePrice: 500,
    minWholesaleQty: 50,
    category: 'Promotional Ball',
    size: 'Size 5',
    weight: '380-400g',
    material: 'PVC',
    stock: 500,
    sku: 'PROMO-CUS-001',
    features: ['Excellent for logo printing', 'Cost-effective bulk option', 'Customizable designs'],
    isFeatured: false,
    isAvailable: true,
    customLogoAvailable: true,
    logoSetupFee: 500,
    rating: { average: 4.2, count: 12 },
    tags: ['promotional', 'custom', 'corporate'],
  },
];

export async function POST() {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    await Review.deleteMany({});

    // Create admin user
    const adminPassword = await bcrypt.hash('Admin@123', 10);
    await User.create({
      name: 'Admin',
      email: 'admin@footballshop.bd',
      password: adminPassword,
      role: 'admin',
      isVerified: true,
      phone: '01712345678',
      address: {
        street: 'House 1, Road 1',
        city: 'Dhaka',
        division: 'Dhaka',
        zipCode: '1000',
        country: 'Bangladesh',
      },
    });

    // Create test user
    const userPassword = await bcrypt.hash('User@123', 10);
    await User.create({
      name: 'Test User',
      email: 'user@example.com',
      password: userPassword,
      role: 'user',
      isVerified: true,
      phone: '01912345678',
      address: {
        street: 'House 10, Road 5',
        city: 'Chittagong',
        division: 'Chittagong',
        zipCode: '4000',
        country: 'Bangladesh',
      },
    });

    // Create products
    await Product.insertMany(sampleProducts);

    // Create sample reviews
    const sampleReviews = [
      {
        userName: 'Mohammed Rahman',
        rating: 5,
        title: 'Best footballs in Bangladesh!',
        content: 'We\'ve ordered over 100 balls for our academy. The quality is exceptional and the custom logo printing turned out perfect.',
        isVerifiedPurchase: true,
        isApproved: true,
      },
      {
        userName: 'Fatima Ahmed',
        rating: 5,
        title: 'Amazing wholesale prices',
        content: 'As a school principal, I was looking for quality footballs at reasonable prices. The wholesale discount made it very affordable.',
        isVerifiedPurchase: true,
        isApproved: true,
      },
      {
        userName: 'Karim Hassan',
        rating: 5,
        title: 'Professional quality',
        content: 'Ordered FIFA Quality Pro balls for our tournament. Players loved the feel and flight consistency.',
        isVerifiedPurchase: true,
        isApproved: true,
      },
    ];

    await Review.insertMany(sampleReviews);

    return NextResponse.json({
      success: true,
      message: 'Database seeded successfully',
      data: {
        users: 2,
        products: sampleProducts.length,
        reviews: sampleReviews.length,
      },
    });
  } catch (error) {
    console.error('Seed error:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to seed database',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
