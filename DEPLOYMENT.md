# 🚀 Vercel Deployment Guide

## Quick Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/football-shop)

## Prerequisites

1. **Vercel Account** - Sign up at https://vercel.com
2. **MongoDB Atlas** - Free tier at https://cloud.mongodb.com
3. **GitHub/GitLab/Bitbucket** - To connect your repository

## Step-by-Step Deployment

### 1. Prepare Your Repository

```bash
# Commit all changes
git add .
git commit -m "Prepare for Vercel deployment"
git push origin main
```

### 2. Connect to Vercel

1. Go to https://vercel.com/new
2. Import your Git repository
3. Select the project to deploy

### 3. Configure Environment Variables

In Vercel project settings, add these environment variables:

| Variable | Value |
|----------|-------|
| `MONGODB_URI` | Your MongoDB Atlas connection string |
| `JWT_SECRET` | Random 32+ character string |

**Get MongoDB URI:**
1. Go to https://cloud.mongodb.com
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Copy the connection string
5. Replace `<password>` with your database password

**Generate JWT Secret:**
```bash
# Use this command or visit https://generate-secret.vercel.app/32
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 4. Deploy

1. Click "Deploy" in Vercel
2. Wait for build to complete (~2-3 minutes)
3. Your app will be live at `https://your-app.vercel.app`

### 5. Seed Database

After first deployment, seed the database:

**Option A: Vercel CLI (Recommended)**
```bash
# Install Vercel CLI
npm i -g vercel

# Login and link project
vercel login
vercel link

# Run seed script
vercel env pull
npm run seed
```

**Option B: Manual via MongoDB Atlas**
1. Go to MongoDB Atlas
2. Open "Collections"
3. Manually add admin user and products

### 6. Configure Production URL

In Vercel settings:
1. Go to "Domains"
2. Add your custom domain (optional)
3. Set as production

## Environment Variables

### Required
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/football-shop-bd
JWT_SECRET=your-secret-key-minimum-32-characters
```

### Optional
```env
NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
```

## Build Settings

Vercel auto-detects Next.js. No additional configuration needed.

- **Framework Preset**: Next.js
- **Build Command**: `npm run build`
- **Output Directory**: `.next`
- **Install Command**: `npm install`

## Post-Deployment Checklist

- [ ] Environment variables set
- [ ] Database seeded with products
- [ ] Admin user created
- [ ] Test login functionality
- [ ] Test product browsing
- [ ] Test cart and checkout
- [ ] Test admin dashboard
- [ ] Configure custom domain (optional)
- [ ] Set up Vercel Analytics (optional)

## Troubleshooting

### Build Fails
Check build logs in Vercel dashboard. Common issues:
- Missing environment variables
- TypeScript errors
- Missing dependencies

### API Routes Not Working
- Ensure MongoDB URI is correct
- Check MongoDB Atlas network access (allow all IPs: 0.0.0.0/0)
- Verify database user has read/write permissions

### Database Connection Errors
- Check MongoDB Atlas connection string
- Ensure IP whitelist includes Vercel (use 0.0.0.0/0 for serverless)
- Verify database user credentials

## Vercel CLI Commands

```bash
# Install CLI
npm i -g vercel

# Login
vercel login

# Link project
vercel link

# Pull environment variables
vercel env pull

# Deploy to preview
vercel

# Deploy to production
vercel --prod

# View logs
vercel logs
```

## Performance Optimization

### Automatic Optimizations by Vercel
- ✅ Edge Network (CDN)
- ✅ Image Optimization
- ✅ Automatic HTTPS
- ✅ Gzip Compression
- ✅ HTTP/2

### Manual Optimizations
- Enable Vercel Analytics
- Configure ISR (Incremental Static Regeneration)
- Use Vercel Blob for image storage (optional)

## Monitoring

### Vercel Dashboard
- View deployment logs
- Monitor function invocations
- Check analytics

### MongoDB Atlas
- Monitor database performance
- Check slow queries
- Review connection logs

## Updating After Deployment

```bash
# Make changes
git add .
git commit -m "Update feature"
git push origin main

# Vercel auto-deploys on push!
```

## Custom Domain

1. Go to Vercel → Project → Domains
2. Add your domain
3. Update DNS records as shown
4. Wait for SSL certificate (~5 minutes)

## Support

- Vercel Docs: https://vercel.com/docs
- Next.js Docs: https://nextjs.org/docs
- MongoDB Atlas: https://www.mongodb.com/docs/atlas

## Security Notes

- Never commit `.env` file
- Keep JWT_SECRET secure
- Use strong MongoDB password
- Enable MongoDB Atlas IP whitelist
- Regular dependency updates

---

**Ready to deploy!** 🚀
