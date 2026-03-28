# 🚀 Quick Setup Script

# 1. Install Vercel CLI (if not installed)
echo "Installing Vercel CLI..."
npm install -g vercel

# 2. Login to Vercel
echo "Logging in to Vercel..."
vercel login

# 3. Link project
echo "Linking project..."
vercel link

# 4. Pull environment variables
echo "Pulling environment variables..."
vercel env pull

# 5. Install dependencies
echo "Installing dependencies..."
npm install

# 6. Build project
echo "Building project..."
npm run build

# 7. Deploy to preview
echo "Deploying to preview..."
vercel

echo ""
echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Update environment variables in Vercel dashboard"
echo "2. Run: vercel --prod  (to deploy to production)"
echo "3. After deployment, seed database: curl -X POST https://your-app.vercel.app/api/seed"
echo ""
