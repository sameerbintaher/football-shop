# Football Shop BD - E-Commerce Web Application

A production-ready football (soccer ball) e-commerce web application built for the Bangladesh market.

## 🚀 Quick Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/football-shop)

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed deployment instructions.

## 🏈 Features

### Customer Features
- Browse and search football products
- Filter by category, price, and sort options
- Detailed product pages with images
- Shopping cart with wholesale pricing
- Checkout with multiple payment options (COD, bKash, Nagad, Bank Transfer)
- User dashboard with order history
- Custom logo request feature for bulk orders
- Profile management

### Admin Features
- Product management (CRUD)
- Order management with status updates
- Logo request review and quotation system
- User management
- Dashboard with statistics

### Business Features
- Retail and wholesale pricing
- Bulk order discounts (3-15% based on quantity)
- Custom logo printing service
- Bangladesh-specific delivery charges
- BDT currency throughout

## 🛠 Tech Stack

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs

## 📁 Project Structure

```
football-shop/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (public)/           # Public pages (home, products, about)
│   │   ├── (auth)/             # Auth pages (login, register)
│   │   ├── (dashboard)/        # User dashboard
│   │   ├── (admin)/            # Admin dashboard
│   │   └── api/                # API routes
│   ├── components/             # React components
│   │   ├── layout/             # Header, Footer
│   │   ├── product/            # ProductCard, ProductGrid
│   │   ├── ui/                 # UI components, icons
│   │   └── admin/              # Admin components
│   ├── context/                # React contexts (Auth, Cart)
│   ├── lib/                    # Utilities (mongodb, auth, jwt, api)
│   ├── models/                 # Mongoose models
│   ├── utils/                  # Helper functions
│   └── scripts/                # Database seed script
├── uploads/                    # File uploads directory
└── public/                     # Static assets
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- MongoDB (local or Atlas)

### Installation

1. Clone the repository and navigate to the project:
```bash
cd football-shop
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file:
```bash
cp .env.example .env
```

4. Update the `.env` file with your MongoDB connection string:
```env
MONGODB_URI=mongodb://localhost:27017/football-shop-bd
JWT_SECRET=your-super-secret-jwt-key
```

5. Seed the database:
```bash
npm run seed
```

6. Start the development server:
```bash
npm run dev
```

7. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 👤 Default Credentials

After seeding the database:

**Admin:**
- Email: `admin@footballshop.bd`
- Password: `Admin@123`

**Test User:**
- Email: `user@example.com`
- Password: `User@123`

## 📦 API Endpoints

### Public
- `GET /api/products` - List products (with filters)
- `GET /api/products/[slug]` - Get product details

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout

### Orders (Authenticated)
- `GET /api/orders` - List user's orders
- `POST /api/orders` - Create new order
- `GET /api/orders/[id]` - Get order details

### Logo Requests (Authenticated)
- `GET /api/logo-requests` - List user's logo requests
- `POST /api/logo-requests/new` - Create logo request

### Admin (Requires admin role)
- `GET /api/admin/products` - List all products
- `POST /api/admin/products` - Create product
- `PATCH /api/admin/products/[id]` - Update product
- `DELETE /api/admin/products/[id]` - Delete product
- `GET /api/admin/orders` - List all orders
- `PATCH /api/admin/orders/[id]` - Update order status
- `GET /api/admin/logo-requests` - List all logo requests
- `PATCH /api/admin/logo-requests/[id]` - Update logo request
- `GET /api/admin/users` - List all users

## 💰 Wholesale Pricing

| Quantity | Discount |
|----------|----------|
| 10-19 pcs | 3% off |
| 20-49 pcs | 5% off |
| 50-99 pcs | 10% off |
| 100+ pcs | 15% off |

## 🎨 Custom Logo Service

- Minimum order: 10 pieces
- Logo types: Embossed, Printed, or Both
- Setup fee: ৳300-500 (waived for 50+ orders)
- Turnaround: 7-14 business days

## 🚚 Delivery Charges (Bangladesh)

| Division | Charge |
|----------|--------|
| Dhaka | ৳60 |
| Chittagong | ৳120 |
| Other Divisions | ৳150 |

Free delivery on orders over ৳5000 in Dhaka.

## 📱 Payment Methods

- Cash on Delivery (COD)
- bKash
- Nagad
- Rocket
- Bank Transfer

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Role-based access control
- Protected API routes
- Input validation

## 🏗 Production Deployment

1. Build the application:
```bash
npm run build
```

2. Start the production server:
```bash
npm start
```

### Environment Variables for Production
- Set `MONGODB_URI` to your MongoDB Atlas connection string
- Set a strong `JWT_SECRET`
- Set `NEXT_PUBLIC_APP_URL` to your production URL

## 📝 License

MIT License - feel free to use this project for your needs.

## 🤝 Support

For questions or issues, please contact:
- Email: info@footballshop.bd
- Phone: +880 1234 567890
