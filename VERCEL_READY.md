# Football Shop BD - Vercel Ready! 🚀

## ✅ Deployment Checklist

### Before Deploying

- [ ] MongoDB Atlas cluster created
- [ ] Environment variables configured
- [ ] Git repository initialized
- [ ] Code committed and pushed

### Environment Variables Required

Create these in Vercel project settings:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/football-shop-bd
JWT_SECRET=your-secret-key-minimum-32-characters-long
```

### Quick Deploy Steps

1. **Push to Git**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/football-shop.git
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to https://vercel.com/new
   - Import your repository
   - Add environment variables
   - Click Deploy

3. **Seed Database** (After deployment)
   
   **Option A: Via API (Easiest)**
   ```bash
   # After deployment, call the seed endpoint
   curl -X POST https://your-app.vercel.app/api/seed
   ```
   
   **Option B: Via Vercel CLI**
   ```bash
   vercel env pull
   npm run seed
   ```

4. **Test Your App**
   - Visit your Vercel URL
   - Login as admin: `admin@footballshop.bd` / `Admin@123`
   - Browse products
   - Test cart and checkout

## 📁 Project Structure

```
football-shop/
├── src/
│   ├── app/
│   │   ├── (public)/          # Public pages
│   │   ├── (auth)/            # Login/Register
│   │   ├── (dashboard)/       # User dashboard
│   │   ├── (admin)/           # Admin dashboard
│   │   └── api/               # API routes
│   ├── components/            # React components
│   ├── context/               # React contexts
│   ├── lib/                   # Utilities
│   ├── models/                # Mongoose models
│   └── scripts/               # Seed script
├── vercel.json                # Vercel config
├── .env.example              # Environment template
├── DEPLOYMENT.md             # Detailed deployment guide
└── README.md                 # This file
```

## 🔧 Configuration Files

### vercel.json
```json
{
  "version": 2,
  "buildCommand": "npm run build",
  "devCommand": "npm run dev",
  "framework": "nextjs",
  "regions": ["sin1"]
}
```

### package.json Scripts
```json
{
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "seed": "ts-node src/scripts/seed.ts",
  "vercel-build": "next build"
}
```

## 🌐 MongoDB Atlas Setup

1. **Create Cluster**
   - Go to https://cloud.mongodb.com
   - Create free M0 cluster
   - Choose region close to your users (Singapore recommended for BD)

2. **Create Database User**
   - Database Access → Add New User
   - Username: `footballshop_admin`
   - Password: (save this!)

3. **Network Access**
   - Network Access → Add IP Address
   - Choose "Allow from Anywhere" (0.0.0.0/0)
   - Required for Vercel serverless functions

4. **Get Connection String**
   - Database → Connect → Connect your application
   - Copy the connection string
   - Replace `<password>` with your password

## 🚨 Important Notes

### Security
- Never commit `.env` file
- Keep JWT_SECRET secure (32+ characters)
- Use strong MongoDB password
- Enable MongoDB Atlas IP whitelist

### MongoDB Atlas for Vercel
- Must allow 0.0.0.0/0 for serverless functions
- Or use Vercel's IP ranges (advanced)
- Free tier M0 is sufficient for starting

### Environment Variables
- Set in Vercel → Project → Settings → Environment Variables
- Add for both "Preview" and "Production"
- Redeploy after adding variables

## 📊 Post-Deployment

### Verify Deployment
- [ ] Homepage loads
- [ ] Products page shows items
- [ ] Login works
- [ ] Admin dashboard accessible
- [ ] Cart functionality works
- [ ] Checkout process works

### Default Credentials
```
Admin: admin@footballshop.bd / Admin@123
User:  user@example.com / User@123
```

### Monitoring
- Vercel Dashboard → Analytics
- MongoDB Atlas → Metrics
- Check function invocation logs

## 🛠 Troubleshooting

### Build Fails
```bash
# Check locally first
npm run build

# Fix TypeScript errors
npm run lint
```

### Database Connection Error
- Verify MONGODB_URI is correct
- Check MongoDB Atlas network access
- Ensure database user has read/write permissions

### API Routes Not Working
- Check environment variables are set
- Verify MongoDB connection
- Check Vercel function logs

## 📈 Optimization

### Automatic by Vercel
- ✅ CDN (Edge Network)
- ✅ Image optimization
- ✅ Automatic HTTPS
- ✅ Gzip compression

### Manual
- Enable Vercel Analytics
- Configure ISR for product pages
- Use Vercel Blob for images (optional)

## 🔗 Useful Links

- Vercel Docs: https://vercel.com/docs
- Next.js Docs: https://nextjs.org/docs
- MongoDB Atlas: https://www.mongodb.com/docs/atlas
- Vercel CLI: https://vercel.com/docs/cli

## 💡 Tips

1. **Use Vercel CLI** for local development with production env vars
2. **Enable Preview Deployments** for pull requests
3. **Set up Custom Domain** in Vercel settings
4. **Monitor Function Duration** - keep API routes fast
5. **Use MongoDB indexes** for better query performance

---

**Ready to deploy!** 🚀

For detailed instructions, see [DEPLOYMENT.md](DEPLOYMENT.md)
