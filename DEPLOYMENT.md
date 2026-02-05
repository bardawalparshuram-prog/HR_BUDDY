# Deployment Guide - Render.com

This guide will help you deploy HR Buddy to Render.com with both frontend and backend services.

## Prerequisites

- A [Render.com](https://render.com) account (free tier available)
- Your GitHub repository: https://github.com/bardawalparshuram-prog/HR_BUDDY.git
- Your Groq API key (already configured locally)

## Deployment Steps

### 1. Push to GitHub

Your code is already on GitHub and up to date. ✓

### 2. Deploy to Render

1. Go to [Render Dashboard](https://dashboard.render.com)
2. Click **"New"** → **"Blueprint"**
3. Connect your GitHub account if not already connected
4. Select the repository: `bardawalparshuram-prog/HR_BUDDY`
5. Render will automatically detect the `render.yaml` file
6. Click **"Apply"** to create both services

### 3. Configure Environment Variables

#### Backend Service (hr-buddy-backend)

After the blueprint is applied, go to the backend service settings:

1. Navigate to **Environment** section
2. Add the following environment variables:
   - `GROQ_API_KEY` = `your_groq_api_key_here` (get from your local `.env` file or [Groq Console](https://console.groq.com))
   - `CORS_ORIGINS` = `https://hr-buddy-frontend.onrender.com` (update with your actual frontend URL after deployment)

#### Frontend Service (hr-buddy-frontend)

1. Navigate to **Environment** section of the frontend service
2. Add:
   - `VITE_API_URL` = `https://hr-buddy-backend.onrender.com` (update with your actual backend URL)

> **Important**: After deployment, Render will provide specific URLs for your services. Update the environment variables with the actual URLs.

### 4. Deploy

- Render will automatically build and deploy both services
- Backend deployment takes ~3-5 minutes
- Frontend deployment takes ~2-3 minutes

### 5. Verify Deployment

Once deployed, you'll have two URLs:
- **Frontend**: `https://hr-buddy-frontend.onrender.com`
- **Backend**: `https://hr-buddy-backend.onrender.com`

Test the frontend by:
1. Opening the frontend URL in your browser
2. Try asking the chatbot: "What is the leave policy?"
3. Test leave application and manager dashboard features

## Post-Deployment Updates

### Update CORS Origins

After getting your frontend URL, update the backend environment variable:

```bash
CORS_ORIGINS=https://hr-buddy-frontend.onrender.com
```

### Update API URL

Make sure the frontend has the correct backend URL:

```bash
VITE_API_URL=https://hr-buddy-backend.onrender.com
```

Then trigger a redeploy of both services from the Render dashboard.

## Automatic Deployments

Render will automatically redeploy when you push to the `main` branch on GitHub.

## Free Tier Limitations

- Services may spin down after 15 minutes of inactivity
- First request after spin-down may take 30-60 seconds
- 750 hours/month of runtime per service (sufficient for personal projects)

## Troubleshooting

### Backend fails to start
- Check that `GROQ_API_KEY` is set correctly
- View logs in Render dashboard

### Frontend can't connect to backend
- Verify `VITE_API_URL` points to the correct backend URL
- Check `CORS_ORIGINS` includes your frontend URL

### Database issues
- SQLite database will be created automatically on first run
- Note: Free tier uses ephemeral storage, database resets on redeploy

## Need a Persistent Database?

For production, consider:
1. Upgrade to Render's paid plan with persistent disks
2. Use Render's PostgreSQL service (recommended for production)
3. Use external database services (Supabase, PlanetScale, etc.)

---

For support, visit [Render Docs](https://render.com/docs) or check the project README.
