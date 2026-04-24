# Deployment Guide for BFHL Application

## Render Deployment

This application is configured for deployment on Render using the `render.yaml` configuration file.

### Prerequisites

1. GitHub repository with the code
2. Render account (free tier available)
3. Repository connected to Render

### Automatic Deployment

The `render.yaml` file in the root directory configures two services:

1. **Backend Service** (`bfhl-backend`)
   - Node.js application
   - Runs on port 10000 (Render's default)
   - Environment variables configured
   - Auto-deploys on push to main branch

2. **Frontend Service** (`bfhl-frontend`)
   - Static React application
   - Builds and serves from `/dist` folder
   - Auto-deploys on push to main branch

### Environment Variables

#### Backend
- `NODE_ENV`: production
- `PORT`: 10000 (Render's default)
- `USER_ID`: Tanvi_Shrirao_24122004
- `EMAIL_ID`: ts7647@srmist.edu.in
- `ROLL_NUMBER`: RA2311003011225

#### Frontend
- `VITE_API_URL`: https://bfhl-backend.onrender.com

### Manual Deployment Steps

1. **Connect Repository to Render**
   - Go to [Render Dashboard](https://dashboard.render.com/)
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Select the `bfhl-OA` repository

2. **Configure Backend Service**
   - Name: `bfhl-backend`
   - Environment: Node
   - Root Directory: `backend`
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Add environment variables listed above

3. **Configure Frontend Service**
   - Name: `bfhl-frontend`
   - Environment: Static Site
   - Root Directory: `frontend`
   - Build Command: `npm install && npm run build`
   - Publish Directory: `dist`
   - Add environment variable: `VITE_API_URL=https://bfhl-backend.onrender.com`

4. **Deploy**
   - Both services will automatically deploy when pushed to main branch
   - Monitor deployment logs in Render dashboard

### Local Development

To run locally:

```bash
# Backend
cd backend
npm install
npm run dev

# Frontend (in separate terminal)
cd frontend
npm install
npm run dev
```

### URLs After Deployment

- Backend: `https://bfhl-backend.onrender.com`
- Frontend: `https://bfhl-frontend.onrender.com`

### Troubleshooting

1. **Backend Issues**
   - Check environment variables in Render dashboard
   - Verify PORT is set to 10000
   - Check deployment logs

2. **Frontend Issues**
   - Ensure API URL is correctly set
   - Check build logs for any errors
   - Verify static site configuration

3. **CORS Issues**
   - Backend already has CORS enabled
   - Ensure frontend API URL matches backend URL

### Features

- ✅ Automatic deployment on git push
- ✅ Environment-specific configuration
- ✅ Health checks
- ✅ Proper error handling
- ✅ Production-ready build process
- ✅ CORS enabled for cross-origin requests
