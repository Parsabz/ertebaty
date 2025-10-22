# Netlify Deployment Guide

This guide explains how to deploy the Persian Customer Management System to Netlify.

## Prerequisites

1. A Netlify account (free tier is sufficient)
2. A Supabase project with the database schema set up
3. Your Supabase project credentials

## Environment Variables Setup

### Required Environment Variables

You need to configure the following environment variables in your Netlify dashboard:

1. **NEXT_PUBLIC_SUPABASE_URL**
   - Value: Your Supabase project URL (e.g., `https://your-project.supabase.co`)
   - Found in: Supabase Dashboard → Settings → API → Project URL

2. **NEXT_PUBLIC_SUPABASE_ANON_KEY**
   - Value: Your Supabase anonymous/public key
   - Found in: Supabase Dashboard → Settings → API → Project API keys → anon/public

### Optional Environment Variables

3. **SUPABASE_SERVICE_ROLE_KEY** (Optional)
   - Value: Your Supabase service role key (for admin operations)
   - Found in: Supabase Dashboard → Settings → API → Project API keys → service_role
   - ⚠️ Keep this secure - only use if needed for admin functions

4. **SUPABASE_JWT_SECRET** (Optional)
   - Value: Your JWT secret for token validation
   - Found in: Supabase Dashboard → Settings → API → JWT Settings → JWT Secret

### How to Set Environment Variables in Netlify

1. **Via Netlify Dashboard:**
   - Go to your site dashboard on Netlify
   - Navigate to Site settings → Environment variables
   - Click "Add a variable"
   - Enter the variable name and value
   - Click "Create variable"
   - Repeat for all required variables

2. **Via Netlify CLI:**
   ```bash
   netlify env:set NEXT_PUBLIC_SUPABASE_URL "your_supabase_url_here"
   netlify env:set NEXT_PUBLIC_SUPABASE_ANON_KEY "your_anon_key_here"
   ```

## Deployment Steps

### Method 1: Git Integration (Recommended)

1. **Connect Repository:**
   - Push your code to GitHub, GitLab, or Bitbucket
   - In Netlify dashboard, click "New site from Git"
   - Choose your Git provider and repository
   - Select the branch to deploy (usually `main` or `master`)

2. **Build Settings:**
   - Build command: `npm run build`
   - Publish directory: `out`
   - Node version: `18` (set in netlify.toml)

3. **Environment Variables:**
   - Set up the environment variables as described above

4. **Deploy:**
   - Click "Deploy site"
   - Netlify will automatically build and deploy your site
   - Future pushes to the connected branch will trigger automatic deployments

### Method 2: Manual Deploy

1. **Build Locally:**
   ```bash
   npm install
   npm run build
   ```

2. **Deploy:**
   - Drag and drop the `out` folder to Netlify's deploy area
   - Or use Netlify CLI: `netlify deploy --prod --dir=out`

## Build Configuration

The project includes a `netlify.toml` file with optimized settings:

- **Build command:** `npm run build`
- **Publish directory:** `out` (static export output)
- **Node version:** 18
- **Security headers:** Configured for security best practices
- **Caching:** Optimized for static assets
- **Redirects:** Handles client-side routing

## Verification Steps

After deployment, verify the following:

1. **Site loads correctly:** Visit your Netlify URL
2. **Database connection:** Try adding a new customer
3. **Search functionality:** Test customer search
4. **Persian text rendering:** Verify RTL text displays correctly
5. **Responsive design:** Test on mobile devices

## Troubleshooting

### Common Issues

1. **Build Failures:**
   - Check build logs in Netlify dashboard
   - Ensure all dependencies are in `package.json`
   - Verify Node version compatibility

2. **Environment Variable Issues:**
   - Double-check variable names (case-sensitive)
   - Ensure values don't have extra spaces or quotes
   - Verify Supabase credentials are correct

3. **Database Connection Errors:**
   - Verify Supabase URL and keys are correct
   - Check Supabase project is active
   - Ensure RLS policies allow public access if needed

4. **Routing Issues:**
   - Verify `netlify.toml` redirects are configured
   - Check that `output: 'export'` is set in `next.config.mjs`

### Getting Help

- Check Netlify build logs for specific error messages
- Verify Supabase connection using the health check script:
  ```bash
  npm run db:health
  ```
- Review browser console for client-side errors

## Performance Optimization

The deployment is optimized for:

- **Static asset caching:** Long-term caching for immutable assets
- **Security headers:** CSP and security headers configured
- **Image optimization:** Unoptimized images for static export compatibility
- **Bundle optimization:** Tree shaking and code splitting enabled

## Custom Domain (Optional)

To use a custom domain:

1. Go to Site settings → Domain management
2. Click "Add custom domain"
3. Follow the DNS configuration instructions
4. Enable HTTPS (automatic with Netlify)

Your Persian Customer Management System is now deployed and ready for use!