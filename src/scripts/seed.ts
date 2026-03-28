/**
 * Database Seed Script
 * Run with: npm run seed
 */

import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { connectDB } from '../lib/mongodb';
import User from '../models/User';
import Product from '../models/Product';
import Review from '../models/Review';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/football-shop-bd';

const sampleProducts = [
  {
    name: 'FIFA Quality Pro Match Ball',
    slug: 'fifa-quality-pro-match-ball',
    description: 'Professional match ball with FIFA Quality Pro certification. Perfect for official matches and tournaments. Features thermal-bonded panels for seamless surface and consistent flight.',
    price: 2500,
    wholesalePrice: 2000,
    minWholesaleQty: 10,
    category: 'Match Ball',
    size: 'Size 5',
    weight: '420-445g',
    material: 'PU Leather',
    stock: 100,
    sku: 'FIFA-MATCH-001',
    features: [
      'FIFA Quality Pro certified',
      'Thermal-bonded seamless surface',
      'Butyl bladder for air retention',
      'Premium PU leather construction',
      'Ideal for professional matches',
    ],
    isFeatured: true,
    isAvailable: true,
    customLogoAvailable: true,
    logoSetupFee: 500,
    tags: ['fifa', 'match ball', 'professional', 'tournament'],
  },
  {
    name: 'Premium Training Ball',
    slug: 'premium-training-ball',
    description: 'Durable training ball designed for daily practice sessions. Machine-stitched construction ensures longevity while maintaining good playability.',
    price: 1200,
    wholesalePrice: 900,
    minWholesaleQty: 20,
    category: 'Training Ball',
    size: 'Size 5',
    weight: '410-430g',
    material: 'PVC',
    stock: 250,
    sku: 'TRN-PREM-001',
    features: [
      'Machine-stitched durability',
      'High-quality PVC cover',
      'Latex bladder for responsiveness',
      'Suitable for all surfaces',
      'Great value for training'
    ],
    isFeatured: true,
    isAvailable: true,
    customLogoAvailable: true,
    logoSetupFee: 400,
    tags: ['training', 'practice', 'durable', 'club'],
  },
  {
    name: 'Street Football Pro',
    slug: 'street-football-pro',
    description: 'Extra durable street football designed for rough surfaces. Reinforced outer layer withstands concrete and asphalt play.',
    price: 800,
    wholesalePrice: 600,
    minWholesaleQty: 20,
    category: 'Street Ball',
    size: 'Size 5',
    weight: '400-420g',
    material: 'Rubber',
    stock: 200,
    sku: 'STR-PRO-001',
    features: [
      'Extra durable rubber construction',
      'Reinforced outer layer',
      'Perfect for street play',
      'All-weather performance',
      'High bounce for street games'
    ],
    isFeatured: true,
    isAvailable: true,
    customLogoAvailable: true,
    logoSetupFee: 350,
    tags: ['street', 'outdoor', 'durable', 'rubber'],
  },
  {
    name: 'Futsal Indoor Ball',
    slug: 'futsal-indoor-ball',
    description: 'Low bounce futsal ball designed for indoor courts. FIFA Quality approved for official futsal matches.',
    price: 1500,
    wholesalePrice: 1200,
    minWholesaleQty: 10,
    category: 'Futsal Ball',
    size: 'Size 4',
    weight: '400-440g',
    material: 'PU Leather',
    stock: 80,
    sku: 'FUT-IND-001',
    features: [
      'Low bounce design',
      'FIFA Quality approved',
      'Soft touch PU surface',
      'Ideal for indoor courts',
      'Enhanced control'
    ],
    isFeatured: true,
    isAvailable: true,
    customLogoAvailable: true,
    logoSetupFee: 400,
    tags: ['futsal', 'indoor', 'low bounce', 'fifa'],
  },
  {
    name: 'Kids Mini Football',
    slug: 'kids-mini-football',
    description: 'Size 3 mini football perfect for children and skills training. Lightweight and easy to control for young players.',
    price: 500,
    wholesalePrice: 350,
    minWholesaleQty: 30,
    category: 'Mini Ball',
    size: 'Size 3',
    weight: '300-320g',
    material: 'PVC',
    stock: 150,
    sku: 'MIN-KID-001',
    features: [
      'Perfect for kids aged 6-10',
      'Lightweight design',
      'Easy to control',
      'Durable PVC construction',
      'Great for skills training'
    ],
    isFeatured: false,
    isAvailable: true,
    customLogoAvailable: true,
    logoSetupFee: 300,
    tags: ['kids', 'mini', 'youth', 'training'],
  },
  {
    name: 'Promotional Custom Ball',
    slug: 'promotional-custom-ball',
    description: 'High-quality promotional football ideal for corporate events, giveaways, and brand marketing. Excellent surface for logo printing.',
    price: 600,
    wholesalePrice: 400,
    minWholesaleQty: 50,
    category: 'Promotional Ball',
    size: 'Size 5',
    weight: '380-400g',
    material: 'PVC',
    stock: 500,
    sku: 'PROMO-CUS-001',
    features: [
      'Excellent for logo printing',
      'Cost-effective bulk option',
      'Good quality construction',
      'Customizable designs',
      'Perfect for events'
    ],
    isFeatured: false,
    isAvailable: true,
    customLogoAvailable: true,
    logoSetupFee: 500,
    tags: ['promotional', 'custom', 'corporate', 'branding'],
  },
];

async function seed() {
  try {
    // Connect to database
    mongoose.connection.close();
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    console.log('✅ Cleared existing data');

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
    console.log('✅ Created admin user (admin@footballshop.bd / Admin@123)');

    // Create sample user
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
    console.log('✅ Created test user (user@example.com / User@123)');

    // Create sample products
    await Product.insertMany(sampleProducts);
    console.log('✅ Created sample products');

    // Create sample reviews
    const sampleReviews = [
      {
        user: await User.findOne({ email: 'user@example.com' }).then(u => u?._id),
        userName: 'Mohammed Rahman',
        rating: 5,
        title: 'Best footballs in Bangladesh!',
        content: 'We\'ve ordered over 100 balls for our academy. The quality is exceptional and the custom logo printing turned out perfect. Highly recommended for any sports club!',
        isVerifiedPurchase: true,
        isApproved: true,
      },
      {
        user: await User.findOne({ email: 'user@example.com' }).then(u => u?._id),
        userName: 'Fatima Ahmed',
        rating: 5,
        title: 'Amazing wholesale prices',
        content: 'As a school principal, I was looking for quality footballs at reasonable prices. The wholesale discount made it very affordable. Delivery was quick to Chittagong!',
        isVerifiedPurchase: true,
        isApproved: true,
      },
      {
        user: await User.findOne({ email: 'user@example.com' }).then(u => u?._id),
        userName: 'Karim Hassan',
        rating: 5,
        title: 'Professional quality',
        content: 'Ordered FIFA Quality Pro balls for our tournament. Players loved the feel and flight consistency. Will definitely order again for future events.',
        isVerifiedPurchase: true,
        isApproved: true,
      },
      {
        user: await User.findOne({ email: 'user@example.com' }).then(u => u?._id),
        userName: 'Rahima Begum',
        rating: 5,
        title: 'Great for kids training',
        content: 'Bought the mini footballs for my children\'s training center. Perfect size and weight for kids. Very durable even after months of daily use.',
        isVerifiedPurchase: true,
        isApproved: true,
      },
      {
        user: await User.findOne({ email: 'user@example.com' }).then(u => u?._id),
        userName: 'Imran Khan',
        rating: 5,
        title: 'Excellent customer service',
        content: 'Had questions about custom logo printing. The team was very helpful and provided samples. Final products exceeded our expectations for our corporate event.',
        isVerifiedPurchase: true,
        isApproved: true,
      },
      {
        user: await User.findOne({ email: 'user@example.com' }).then(u => u?._id),
        userName: 'Nasrin Akter',
        rating: 5,
        title: 'Fast delivery to Dhaka',
        content: 'Ordered in the morning and received by evening! The balls are genuine quality. Free delivery over 5000 BDT is a great offer.',
        isVerifiedPurchase: true,
        isApproved: true,
      },
    ];

    await Review.insertMany(sampleReviews);
    console.log('✅ Created sample reviews');

    console.log('\n🎉 Database seeded successfully!');
    console.log('\n📋 Login Credentials:');
    console.log('   Admin: admin@footballshop.bd / Admin@123');
    console.log('   User:  user@example.com / User@123');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error);
    process.exit(1);
  }
}

seed();
