# Deployment Guide

Complete guide to deploy your premium portfolio to production.

## Table of Contents
1. [Vercel Deployment (Recommended)](#vercel-deployment)
2. [Netlify Deployment](#netlify-deployment)
3. [AWS Amplify](#aws-amplify)
4. [Docker](#docker)
5. [Manual Server](#manual-server)
6. [Post-Deployment Checklist](#post-deployment-checklist)

---

## Vercel Deployment

Vercel is the official Next.js hosting platform - the easiest option!

### Step 1: Push to GitHub
```bash
git init
git add .
git commit -m "Initial portfolio commit"
git remote add origin https://github.com/your-username/portfolio.git
git push -u origin main
```

### Step 2: Connect to Vercel
1. Go to [https://vercel.com](https://vercel.com)
2. Click "Sign up" (use GitHub account)
3. Click "New Project"
4. Select your portfolio repository
5. Vercel auto-detects Next.js - click "Deploy"

### Step 3: Configure Domain
1. After deployment, go to project settings
2. Click "Domains"
3. Add your custom domain or use `vercel.app` subdomain

### That's It! 🎉
Your portfolio is live! Commits to main branch auto-deploy.

### Environment Variables (if needed)
1. In Vercel dashboard, go to Settings → Environment Variables
2. Add any from `.env.local`
3. Redeploy

---

## Netlify Deployment

### Option A: Using Netlify CLI

#### Install CLI
```bash
npm install -g netlify-cli
```

#### Authenticate
```bash
netlify login
```

#### Deploy
```bash
npm run build
netlify deploy --prod --dir=.next
```

### Option B: GitHub Integration (Recommended)

1. Push code to GitHub
2. Go to [https://netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Select GitHub and your repository
5. Netlify auto-configures for Next.js
6. Click "Deploy"

### Set Custom Domain
1. In Netlify dashboard, go to Domain settings
2. Add your custom domain
3. Update DNS records (instructions provided)

---

## AWS Amplify

### Prerequisites
- AWS account
- AWS CLI installed

### Deploy

```bash
# Install Amplify CLI
npm install -g @aws-amplify/cli

# Initialize Amplify
amplify init

# Deploy
amplify publish
```

### GitHub Automatic Deployment
1. Go to AWS Amplify Console
2. Click "Deploy"
3. Select GitHub repository
4. Authorize and select branch
5. Configure build settings (usually auto-configured for Next.js)
6. Start deploying

---

## Docker Deployment

### Create Dockerfile

**File**: `Dockerfile`
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

### Create .dockerignore

**File**: `.dockerignore`
```
node_modules
npm-debug.log
.next
.git
.github
.gitignore
.env.local
```

### Build and Run Locally
```bash
docker build -t portfolio .
docker run -p 3000:3000 portfolio
```

### Deploy to Docker Hub
```bash
docker tag portfolio your-username/portfolio
docker login
docker push your-username/portfolio
```

### Deploy to Cloud Services
- **Heroku**: `heroku container:push web && heroku container:release web`
- **Railway**: Connect GitHub for automatic deployment
- **Render**: Connect GitHub, select Docker, deploy

---

## Manual Server Deployment

### Prerequisites
- Node.js 16+ on your server
- SSH access to server

### Deploy to Your Server

```bash
# On your local machine
npm run build
# Copy build files to server

# On your server
ssh user@your-server.com
cd /var/www/portfolio

npm install --production
npm run start
```

### Using PM2 (Process Manager)
```bash
# On server
npm install -g pm2
pm2 start "npm start" --name portfolio
pm2 save
pm2 startup
```

### Nginx Configuration
```nginx
upstream portfolio {
  server localhost:3000;
}

server {
  listen 80;
  server_name your-domain.com;

  location / {
    proxy_pass http://portfolio;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection 'upgrade';
    proxy_set_header Host $host;
    proxy_cache_bypass $http_upgrade;
  }
}
```

### Enable HTTPS with Let's Encrypt
```bash
sudo apt-get install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

---

## Performance Optimization Before Deployment

### 1. Build Optimization
```bash
# Analyze bundle size
npm run analyze  # If you have build analyzer
```

### 2. Environment Production Build
```bash
# Test production build locally
npm run build
npm start
```

### 3. Performance Testing
- Lighthouse: https://developers.google.com/web/tools/lighthouse
- WebPageTest: https://www.webpagetest.org/
- GTmetrix: https://gtmetrix.com/

### 4. Image Optimization
Already handled by Next.js Image component ✓

### 5. CSS Optimization
Tailwind CSS purges unused styles automatically ✓

---

## Post-Deployment Checklist

### Initial Verification
- [ ] Site loads without errors
- [ ] All sections visible and scrollable
- [ ] Mobile view looks correct
- [ ] All links work
- [ ] Forms submit correctly
- [ ] Animations smooth on target devices

### SEO & Metadata
- [ ] Meta title updated to your name
- [ ] Meta description customized
- [ ] Open Graph tags accurate
- [ ] Favicon showing correctly
- [ ] Social share preview looks good

### Performance Checks
- [ ] Google Lighthouse score 90+
- [ ] Core Web Vitals all green
- [ ] Mobile PageSpeed optimized
- [ ] Load time < 3 seconds

### Security
- [ ] HTTPS enabled (green lock 🔒)
- [ ] No console errors in DevTools
- [ ] No mixed content warnings
- [ ] CSP headers set (optional)

### Analytics & Monitoring
- [ ] Google Analytics added (optional)
- [ ] Error monitoring enabled (optional)
- [ ] Uptime monitoring active (optional)

### Maintenance Setup
- [ ] Auto-deployment configured
- [ ] Backup strategy in place
- [ ] Update schedule planned
- [ ] Contact form backend (if used)

---

## Monitoring After Deployment

### Set Up Monitoring
```bash
# Uptime monitoring
- Use UptimeRobot.com (free)
- Set up alerts for downtime

# Error tracking
- Sentry.io (free tier available)
- LogRocket (session replay)
```

### Keep It Updated
```bash
# Regularly update dependencies
npm update
npm audit fix
npm run build
# Commit and push for auto-deployment
```

---

## Troubleshooting Deployment Issues

### Build Fails on Deployment
```bash
# Check build locally
npm run build

# Check for TypeScript errors
npx tsc --noEmit

# Check for missing dependencies
npm install --production
```

### Site Shows 404 After Deployment
- Ensure build completed successfully
- Check serverless function logs (Vercel)
- Verify environment variables set

### Styles Missing After Deployment
- Clear browser cache (Ctrl+Shift+Delete)
- Check Tailwind CSS configuration
- Verify `next.config.js` settings

### Slow Performance
- Check bundle size: `npm run build --analyze`
- Enable caching headers
- Use CDN for static assets
- Optimize images

### Environment Variables Not Working
```bash
# On Vercel
1. Go to Settings → Environment Variables
2. Add variables
3. Redeploy (important!)

# Locally (for testing)
echo "NEXT_PUBLIC_VARIABLE=value" >> .env.local
npm run dev
```

---

## Rollback Strategy

### If Something Goes Wrong
1. **Vercel**: Click "Deployments" → Select previous working version → Click "Promote"
2. **Netlify**: Click "Deploys" → Select previous version → Click "Publish"
3. **GitHub**: `git revert COMMIT_ID && git push`

---

## Custom Domain Setup

### Update DNS Records

1. **Get nameservers** from your hosting provider
2. **Update domain registrar** (GoDaddy, Namecheap, etc.)
3. **Point to hosting provider** using provided nameservers
4. **Wait 24 hours** for propagation
5. **Verify**: `nslookup your-domain.com`

### SSL/HTTPS Certificate
- Vercel: Automatic with free Let's Encrypt
- Netlify: Automatic with free Let's Encrypt  
- Others: Use Certbot or your provider's certificate service

---

## Scaling Considerations

### When to Scale
- Handling 1000+ monthly users
- Need background jobs
- Want database integration

### Scaling Options
1. **Vercel Pro/Enterprise** - Automatic scaling
2. **Custom Node.js Server** - Full control
3. **Serverless Functions** - AWS Lambda, Google Cloud

---

## Continuous Deployment Setup

### GitHub Actions (Recommended)

**File**: `.github/workflows/deploy.yml`
```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - name: Deploy to Vercel
        run: npm install -g vercel && vercel --prod
        env:
          VERCEL_TOKEN: ${{ secrets.VERCEL_TOKEN }}
```

---

**Congratulations! Your portfolio is now live! 🚀**

For more info, check README.md or QUICK_START.md
