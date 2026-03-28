# MongoDB Atlas Setup Guide

## Step 1: Create MongoDB Atlas Account

1. Go to https://cloud.mongodb.com
2. Click "Sign Up" (it's free)
3. Complete the registration

## Step 2: Create a Cluster

1. After logging in, click "Build a Database"
2. Choose **FREE** tier (M0 Sandbox)
3. Select a region close to Bangladesh (AWS - Singapore or Mumbai)
4. Click "Create Cluster"

## Step 3: Create Database User

1. Click "Database Access" in the left sidebar
2. Click "+ ADD NEW DATABASE USER"
3. Choose "Password" authentication
4. Enter:
   - **Username**: `footballshop_admin`
   - **Password**: (create a strong password, save it!)
5. Click "Add User"

## Step 4: Whitelist Your IP

1. Click "Network Access" in the left sidebar
2. Click "+ ADD IP ADDRESS"
3. Click "ALLOW ACCESS FROM ANYWHERE" (for development)
   - Or add your specific IP: `0.0.0.0/0`
4. Click "Confirm"

## Step 5: Get Connection String

1. Click "Database" in the left sidebar
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Select:
   - Driver: **Node.js**
   - Version: **5.5 or later**
5. Copy the connection string

## Step 6: Update .env File

Replace the `MONGODB_URI` in your `.env` file:

```
MONGODB_URI=mongodb+srv://footballshop_admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/football-shop-bd?retryWrites=true&w=majority
```

**Important**: Replace `YOUR_PASSWORD` with the password you created in Step 3.

## Step 7: Seed the Database

Run the seed script to create admin user and sample data:

```bash
npm run seed
```

## Step 8: Restart the Server

```bash
npm run dev
```

## Login Credentials

After seeding:
- **Admin**: admin@footballshop.bd / Admin@123
- **User**: user@example.com / User@123

## Troubleshooting

### Connection Error?
- Make sure you've whitelisted your IP address
- Check that the password in the connection string is correct
- Passwords with special characters need URL encoding

### Can't Connect?
- Wait 2-3 minutes after creating the cluster (it takes time to provision)
- Check MongoDB Atlas dashboard for any error messages
