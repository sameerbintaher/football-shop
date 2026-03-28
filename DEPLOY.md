# 🚀 Deploy Football Shop BD to Vercel

## One-Click Deploy

Click the button below to deploy instantly to Vercel:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/football-shop)

## Quick Start (5 Minutes)

### 1. Prepare Repository
```bash
cd football-shop
git init
git add .
git commit -m "Ready for deployment"
git remote add origin https://github.com/yourusername/football-shop.git
git push -u origin main
```

### 2. Deploy to Vercel
1. Go to https://vercel.com/new
2. Import your GitHub repository
3. Configure project:
   - **Framework**: Next.js (auto-detected)
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`

### 3. Add Environment Variables

In Vercel project settings, add:

| Variable | Value |
|----------|-------|
| `MONGODB_URI` | `mongodb+srv://user:pass@cluster.mongodb.net/football-shop-bd` |
| `JWT_SECRET` | Random 32+ character string |

**Get MongoDB URI:**
```
1. https://cloud.mongodb.com → Connect
2. Connect your application
3. Copy connection string
4. Replace <password> with your password
```

**Generate JWT Secret:**
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 4. Deploy!
Click **Deploy** - your app will be live in ~2 minutes

### 5. Seed Database

After deployment, seed the database:

**Option A: Call API**
```bash
curl -X POST https://your-app.vercel.app/api/seed
```

**Option B: Vercel CLI**
```bash
npm i -g vercel
vercel login
vercel env pull
npm run seed
```

## ✅ Done!

Your app is now live at: `https://your-app.vercel.app`

### Login Credentials
- **Admin**: `admin@footballshop.bd` / `Admin@123`
- **User**: `user@example.com` / `User@123`

## Post-Deployment

### Custom Domain (Optional)
1. Vercel → Project → Domains
2. Add your domain
3. Update DNS records
4. SSL auto-provisions (~5 min)

### Environment Variables
Manage in: Vercel → Project → Settings → Environment Variables

### View Logs
- Deployment logs: Vercel → Deployments
- Function logs: Vercel → Functions

## Troubleshooting

### Build Fails
```bash
# Test locally
npm run build

# Fix errors
npm run lint
```

### Database Error
- Check MongoDB URI is correct
- Ensure Atlas allows 0.0.0.0/0
- Verify database user credentials

### API Not Working
- Check environment variables
- Verify MongoDB connection
- Check Vercel function logs

## Support

- **DEPLOYMENT.md** - Detailed deployment guide
- **VERCEL_READY.md** - Complete checklist
- **Vercel Docs** - https://vercel.com/docs
- **Next.js Docs** - https://nextjs.org/docs

---

**Happy Deploying!** 🎉
