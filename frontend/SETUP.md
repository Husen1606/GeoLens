# GeoLens Frontend - Setup and Installation Guide

## Overview
GeoLens Frontend is a React-based web application for analyzing Earth's changes using satellite imagery, NDVI vegetation analysis, and AI-powered insights.

## Tech Stack
- **Framework**: React 19.0
- **Build Tool**: Create React App with CRACO
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI, Shadcn/ui
- **Maps**: MapLibre GL with React Map GL
- **State Management**: Zustand
- **Routing**: React Router DOM
- **Charts**: Recharts
- **HTTP Client**: Axios

## Prerequisites
Before you begin, ensure you have the following installed:
- Node.js 18+ or higher (recommended: v20+)
- Yarn package manager (recommended) or npm
- Git

## Installation Steps

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd geolens/frontend
```

### 2. Install Yarn (if not already installed)
```bash
npm install -g yarn
```

### 3. Install Dependencies
```bash
yarn install
# or
npm install
```

### 4. Set Up Environment Variables
Create a `.env` file in the `/app/frontend` directory:

```bash
# Backend API URL
REACT_APP_BACKEND_URL=http://localhost:8001

# Optional: Custom configuration
PORT=3000
```

**Important**: 
- The backend URL should point to your running backend server
- For production, update this to your production backend URL

### 5. Verify Backend is Running
Before starting the frontend, ensure the backend is running:
```bash
curl http://localhost:8001/api/v1/health
```

Expected response: `{"status":"healthy"}`

## Running the Frontend

### Development Mode (with hot reload)
```bash
yarn start
# or
npm start
```

The application will open automatically at: `http://localhost:3000`

### Build for Production
```bash
yarn build
# or
npm run build
```

Build files will be in the `build/` directory.

### Serve Production Build Locally
```bash
# Install serve globally
yarn global add serve
# or
npm install -g serve

# Serve the build
serve -s build -l 3000
```

## Project Structure
```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── ui/               # Reusable UI components (shadcn/ui)
│   │   ├── map/              # Map-related components
│   │   │   └── HotspotsMapView.jsx
│   │   ├── AnalyticsView.jsx
│   │   ├── ChatPanel.jsx
│   │   ├── GovernmentSchemesView.jsx
│   │   ├── LandingPage.jsx
│   │   ├── MainApp.jsx
│   │   ├── MapView.jsx
│   │   └── NDVIView.jsx
│   ├── hooks/
│   │   └── use-toast.js
│   ├── lib/
│   │   ├── api.js            # Backend API client
│   │   ├── hotspotUtils.js   # Hotspot processing
│   │   ├── utils.js
│   │   └── voiceService.js
│   ├── store/
│   │   └── analysisStore.js  # Zustand state management
│   ├── App.js
│   ├── index.js
│   └── index.css
├── .env                       # Environment variables (create this)
├── package.json
├── tailwind.config.js
├── craco.config.js
└── README.md                  # This file
```

## Key Features

### 1. Satellite Imagery Analysis
- Search any location globally
- Analyze land cover changes over 5+ years
- View before/after satellite images
- Interactive change detection masks

### 2. NDVI Vegetation Analysis
- Normalized Difference Vegetation Index calculations
- Compare vegetation health across time periods
- Visual color-coded vegetation maps
- Statistical analysis of vegetation trends

### 3. Interactive Maps
- **Citywise View**: Satellite imagery with change overlays
- **Hotspots View**: Top 5 areas of change with distinct colors
- Real-time area name geocoding
- Click-to-zoom hotspot navigation

### 4. AI-Powered Chat
- Conversational analysis explanations
- Context-aware responses about changes
- Voice input support (Text-to-Speech)
- Multi-language support

### 5. Analytics Dashboard
- Statistical overview of changes
- Charts and visualizations
- Detailed metrics (NDVI, area changes, pixel counts)

### 6. Government Schemes
- Context-aware scheme recommendations
- Based on detected land changes
- Instant loading (static implementation)

## Configuration

### Backend API Connection
The frontend connects to the backend via the `REACT_APP_BACKEND_URL` environment variable.

**Development**:
```bash
REACT_APP_BACKEND_URL=http://localhost:8001
```

**Production** (example):
```bash
REACT_APP_BACKEND_URL=https://api.geolens.app
```

### Hot Module Replacement
The app uses Create React App with hot reload. Changes to source files will automatically refresh the browser.

### Map Configuration
Maps use ArcGIS satellite imagery (no API key required):
- Satellite base layer
- Labels overlay
- Free to use for development

## Available Scripts

### `yarn start` / `npm start`
Runs the app in development mode at http://localhost:3000

### `yarn build` / `npm run build`
Builds the app for production to the `build` folder

### `yarn test` / `npm test`
Launches the test runner (if tests are configured)

## Troubleshooting

### Port Already in Use
```bash
# Find and kill process on port 3000
lsof -ti:3000 | xargs kill -9  # macOS/Linux
netstat -ano | findstr :3000   # Windows

# Or use a different port
PORT=3001 yarn start
```

### Backend Connection Error
**Error**: "Network Error" or "Failed to fetch"

**Solutions**:
1. Verify backend is running: `curl http://localhost:8001/api/v1/health`
2. Check `.env` file has correct `REACT_APP_BACKEND_URL`
3. Ensure CORS is enabled in backend
4. Restart both frontend and backend

### Map Not Loading (Black Screen)
**Issue**: Hotspots map shows black screen

**Solution**: Already fixed in the code. The map now uses ArcGIS satellite tiles which don't require API keys. If you still see issues:
1. Check browser console for errors
2. Verify MapLibre GL CSS is loaded
3. Clear browser cache and restart

### Hotspots Showing "Loading..." Names
**Issue**: Hotspot names stuck on "Loading..."

**Solution**: This is normal during initial load. Names are fetched via reverse geocoding:
- Uses OpenStreetMap Nominatim API (free, no key required)
- Takes 2-5 seconds to load all names
- Falls back to "Hotspot #X" if geocoding fails

### Build Errors
```bash
# Clear cache and reinstall
rm -rf node_modules yarn.lock
yarn install

# Clear build cache
rm -rf build
yarn build
```

### Dependency Conflicts
```bash
# Force install with legacy peer deps
yarn install --legacy-peer-deps
# or
npm install --legacy-peer-deps
```

## Development Tips

### Enable Debug Mode
Open browser DevTools (F12) and check:
- Console tab for errors
- Network tab for API calls
- Application tab for local storage

### Test API Calls
You can test backend connectivity from browser console:
```javascript
fetch('http://localhost:8001/api/v1/health')
  .then(r => r.json())
  .then(console.log)
```

### State Management
The app uses Zustand for state management. Access store in console:
```javascript
// In React DevTools
useAnalysisStore.getState()
```

## Features by Tab

### Map View
- Toggle between Citywise and Hotspots
- Layer controls (Before/After, Mask, Polygons)
- Location info card
- Download analysis data

### NDVI View
- Before/After/Difference visualization
- NDVI statistics
- Color-coded vegetation health
- Trend analysis

### Analytics View
- Key metrics cards
- Change statistics
- NDVI trends chart
- Time period comparison

### Chat View
- AI-powered analysis explanations
- Context-aware responses
- Voice input (TTS)
- Language selection

### Government Schemes View
- Static, context-aware schemes
- Based on land changes detected
- Categorized by relevance
- Instant loading

## Browser Support
- Chrome/Edge: Latest 2 versions ✅
- Firefox: Latest 2 versions ✅
- Safari: Latest 2 versions ✅
- Mobile browsers: iOS Safari, Chrome Android ✅

## Performance Optimization

### Build Optimization
The production build is optimized with:
- Code splitting
- Minification
- Tree shaking
- Asset optimization

### Image Optimization
Satellite images are:
- Base64 encoded for speed
- Served from backend cache
- Lazy loaded when needed

### Map Performance
- Tiles cached by browser
- Vector layers for fast rendering
- Optimized zoom levels

## Production Deployment

### Option 1: Static Hosting (Netlify, Vercel)
```bash
# Build
yarn build

# Deploy to Netlify
netlify deploy --prod --dir=build

# Deploy to Vercel
vercel --prod
```

### Option 2: Nginx
```nginx
server {
    listen 80;
    server_name geolens.app;
    root /var/www/geolens/build;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api {
        proxy_pass http://localhost:8001;
    }
}
```

### Option 3: Docker
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile
COPY . .
RUN yarn build
RUN yarn global add serve
CMD ["serve", "-s", "build", "-l", "3000"]
EXPOSE 3000
```

## Environment Variables Reference

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `REACT_APP_BACKEND_URL` | Yes | `http://localhost:8001` | Backend API URL |
| `PORT` | No | `3000` | Development server port |

## Common Issues & Solutions

### 1. "CORS Error"
**Cause**: Backend not allowing frontend origin

**Fix**: Backend should have `CORS_ORIGINS="*"` in `.env` or your specific frontend URL

### 2. "Analysis Stuck on Loading"
**Cause**: Backend not responding

**Fix**:
1. Check backend logs
2. Verify API keys are set
3. Test backend directly: `curl http://localhost:8001/api/v1/health`

### 3. "Chat Not Working"
**Cause**: OpenRouter API key issue

**Fix**:
1. Verify `OPENROUTER_API_KEY` is set in backend `.env`
2. Check API key has credits at https://openrouter.ai/
3. Check backend logs for API errors

### 4. "Map Shows Only 1 Month Dates"
**Cause**: Backend date calculation issue

**Fix**: Already fixed in backend. Ensure you're running the latest version where `find_cloud_free_dates` uses `days_back=1825` (5 years).

## Support & Resources

- **API Documentation**: http://localhost:8001/docs
- **React Documentation**: https://react.dev/
- **Tailwind CSS**: https://tailwindcss.com/docs
- **MapLibre GL**: https://maplibre.org/

## Contributing

1. Fork the repository
2. Create your feature branch
3. Make changes
4. Test thoroughly
5. Submit pull request

## License

[Your License Here]
