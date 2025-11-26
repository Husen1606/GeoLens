"# 🌍 GeoLens — A Multi-Modal Earth Analyst

<div align=\"center\">

![GeoLens Banner](https://img.shields.io/badge/GeoLens-Multi--Modal%20Earth%20Analyst-purple?style=for-the-badge)
[![Python](https://img.shields.io/badge/Python-3.9+-blue?style=flat-square&logo=python)](https://python.org)
[![React](https://img.shields.io/badge/React-18+-61DAFB?style=flat-square&logo=react)](https://reactjs.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.100+-009688?style=flat-square&logo=fastapi)](https://fastapi.tiangolo.com)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

**Analyze Earth's changes with satellite imagery, NDVI vegetation analysis, and AI-powered insights**

[Features](#-key-features) • [Architecture](#-system-architecture) • [Quick Start](#-quick-start) • [Documentation](#-documentation) • [Demo](#-live-demo)

</div>

---

## 📋 Table of Contents

- [Project Overview](#-project-overview)
- [Key Features](#-key-features)
- [System Architecture](#-system-architecture)
- [Tech Stack](#-tech-stack)
- [Environment Setup](#-environment-setup)
- [Backend Documentation](#-backend-documentation)
- [Frontend Documentation](#-frontend-documentation)
- [Running Locally](#-running-locally)
- [Testing](#-testing)
- [Deployment](#-deployment)
- [Troubleshooting](#-troubleshooting)
- [Roadmap](#-roadmap)
- [Credits & License](#-credits--license)

---

## 🌟 Project Overview

**GeoLens** is a cutting-edge, full-stack geospatial analysis platform that combines satellite imagery, vegetation health monitoring (NDVI), change detection algorithms, and AI-powered conversational insights into a unified, space-themed interface.

### What is GeoLens?

GeoLens allows users to:
- 🛰️ **Analyze any location on Earth** using real satellite imagery from Sentinel Hub
- 🌱 **Monitor vegetation health** through NDVI (Normalized Difference Vegetation Index) analysis
- 🔍 **Detect land use changes** with advanced change detection algorithms
- 💬 **Chat with AI** about analysis results using Gemini 2.5 Pro
- 🗺️ **Visualize data** on interactive maps with polygon overlays, heatmaps, and layer controls
- 📊 **Explore analytics** through 10+ tabs with 20+ charts and visualizations
- 🗣️ **Multi-language support** with voice input and text-to-speech in 10 languages

### Real-World Applications

- **Environmental Monitoring**: Track deforestation, urban sprawl, and habitat loss
- **Agriculture**: Monitor crop health, irrigation patterns, and yield prediction
- **Urban Planning**: Analyze city growth, infrastructure development, and green space changes
- **Disaster Response**: Assess flood damage, wildfire impact, and post-disaster recovery
- **Climate Research**: Study vegetation patterns, seasonal changes, and climate impacts
- **Conservation**: Track protected areas, wildlife habitats, and ecosystem health

### Space-Themed UI Concept

GeoLens features a stunning **space/cosmos-inspired dark interface** with:
- Pure black background (#000000) for maximum contrast
- Glassmorphism effects with backdrop blur
- Animated stars and cosmic gradients (optional)
- Neon purple/cyan accent colors
- Modern, futuristic typography (Space Grotesk + Manrope)
- Smooth transitions and micro-interactions

---

## 🚀 Key Features

### 🗺️ Interactive Mapping
- **Real satellite imagery** from ESRI World Imagery
- **Hybrid map view** with city/state/country labels
- **Before/After comparison** with slider controls
- **Change mask overlays** with adjustable opacity
- **Polygon overlays** showing detected change regions
- **Collapsible layer controls** for clean map viewing
- **Auto-zoom** to analyzed location after processing

### 📊 Comprehensive Analytics (6 Tabs)
1. **Overview**: KPI cards, change distribution pie chart, NDVI comparison, regional analysis
2. **Satellite Data**: Before/After/Split view, metadata, key insights, algorithm details
3. **Temporal Analysis**: NDVI trends over time, change progression charts
4. **Impact Assessment**: Multi-factor radar chart, severity matrix (High/Medium/Low)
5. **Vegetation Analysis**: Health distribution, detailed NDVI statistics
6. **Technical Details**: 12+ metrics including coordinates, dates, model info, confidence

### 🌿 NDVI Analysis (4 Tabs)
1. **Visual Analysis**: Before/After/Difference images with color legends
2. **Statistics**: Comparison charts, seasonal variation, health index (radial chart)
3. **Distribution**: Value distribution bar chart, vegetation categories pie chart
4. **Trends**: Area chart with change analysis, positive/negative zone detection

### 💬 AI-Powered Chat Interface
- **Conversational AI** using Gemini 2.5 Pro for natural language insights
- **Context-aware responses** about analysis results
- **Multi-language support**: 10 languages (English, Spanish, French, German, Italian, Portuguese, Japanese, Chinese, Hindi)
- **Voice input** with speech recognition in selected language
- **Text-to-speech** with language-specific voices
- **Stop/Start TTS controls** with visual feedback

### 🔬 Advanced Analysis Engine
- **Sentinel Hub integration** for cloud-free satellite imagery
- **Change detection** using computer vision algorithms (OpenCV)
- **NDVI computation** from Red and NIR bands
- **Polygon extraction** from change masks using contour detection
- **GeoJSON generation** for interactive overlays
- **Fallback mode** with synthetic data when Sentinel Hub is unavailable

---

## 🏗️ System Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        FRONTEND (React)                      │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐            │
│  │  Landing   │  │    Main    │  │    Chat    │            │
│  │    Page    │→ │    App     │  │   Panel    │            │
│  └────────────┘  └────────────┘  └────────────┘            │
│         │              │                  │                  │
│         └──────────────┴──────────────────┘                  │
│                        │                                     │
│                   API Client                                 │
└────────────────────────┼────────────────────────────────────┘
                         │ HTTP/REST
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                    BACKEND (FastAPI)                         │
│  ┌──────────────────────────────────────────────────────┐   │
│  │                   API Router                          │   │
│  │  /search  /analyze  /analyze/preview  /chat  /tts    │   │
│  └──────────────────────────────────────────────────────┘   │
│         │              │              │              │       │
│         ▼              ▼              ▼              ▼       │
│  ┌─────────┐   ┌─────────┐   ┌─────────┐   ┌─────────┐    │
│  │ Geospatial│  │ Analysis│   │  Chat   │   │   TTS   │    │
│  │  Service │  │ Service │   │ Service │   │ Service │    │
│  └─────────┘   └─────────┘   └─────────┘   └─────────┘    │
│         │              │              │              │       │
└─────────┼──────────────┼──────────────┼──────────────┼──────┘
          │              │              │              │
          ▼              ▼              ▼              ▼
┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────┐
│  Sentinel   │  │   OpenCV    │  │   Gemini    │  │ Browser │
│     Hub     │  │  + Shapely  │  │   2.5 Pro   │  │   TTS   │
│   (Imagery) │  │  (Polygons) │  │    (LLM)    │  │ (Audio) │
└─────────────┘  └─────────────┘  └─────────────┘  └─────────┘
```

### Data Flow Diagram

```
User Query (Location) 
    │
    ▼
┌─────────────────────────────────────────────────────────────┐
│ 1. SEARCH PHASE                                             │
│    - Nominatim geocoding                                    │
│    - Returns: lat, lon, display_name, bounding box          │
└─────────────────────────────────────────────────────────────┘
    │
    ▼
┌─────────────────────────────────────────────────────────────┐
│ 2. PREVIEW PHASE (Optional)                                 │
│    - Calculate bbox based on zoom level                     │
│    - Returns: center, bounds, estimated area                │
└─────────────────────────────────────────────────────────────┘
    │
    ▼
┌─────────────────────────────────────────────────────────────┐
│ 3. ANALYSIS PHASE                                           │
│    ┌─────────────────────────────────────────────┐         │
│    │ 3a. Find Cloud-Free Dates                   │         │
│    │     - Query Sentinel Hub Catalog            │         │
│    │     - Filter by cloud cover < 20%           │         │
│    │     - Select 2 dates (before/after)         │         │
│    └─────────────────────────────────────────────┘         │
│    │                                                        │
│    ▼                                                        │
│    ┌─────────────────────────────────────────────┐         │
│    │ 3b. Fetch Satellite Imagery                 │         │
│    │     - RGB bands (B04, B03, B02)             │         │
│    │     - Resolution: 10m                        │         │
│    │     - Format: PNG (base64 encoded)          │         │
│    └─────────────────────────────────────────────┘         │
│    │                                                        │
│    ▼                                                        │
│    ┌─────────────────────────────────────────────┐         │
│    │ 3c. Compute NDVI                            │         │
│    │     - Fetch NIR (B08) and Red (B04) bands   │         │
│    │     - NDVI = (NIR - Red) / (NIR + Red)      │         │
│    │     - Calculate stats (mean, std, min, max) │         │
│    │     - Colorize for visualization            │         │
│    └─────────────────────────────────────────────┘         │
│    │                                                        │
│    ▼                                                        │
│    ┌─────────────────────────────────────────────┐         │
│    │ 3d. Change Detection                        │         │
│    │     - Convert to grayscale                  │         │
│    │     - Compute absolute difference           │         │
│    │     - Apply threshold (30)                  │         │
│    │     - Morphological operations (clean mask) │         │
│    └─────────────────────────────────────────────┘         │
│    │                                                        │
│    ▼                                                        │
│    ┌─────────────────────────────────────────────┐         │
│    │ 3e. Polygon Extraction                      │         │
│    │     - Find contours in change mask          │         │
│    │     - Convert pixel coords to lat/lon       │         │
│    │     - Simplify using Douglas-Peucker        │         │
│    │     - Generate GeoJSON FeatureCollection    │         │
│    └─────────────────────────────────────────────┘         │
│    │                                                        │
│    ▼                                                        │
│    ┌─────────────────────────────────────────────┐         │
│    │ 3f. Package Results                         │         │
│    │     - Images (before, after, mask) → base64 │         │
│    │     - NDVI images → base64                  │         │
│    │     - Statistics → JSON                     │         │
│    │     - Metadata → JSON                       │         │
│    └─────────────────────────────────────────────┘         │
└─────────────────────────────────────────────────────────────┘
    │
    ▼
┌─────────────────────────────────────────────────────────────┐
│ 4. RESPONSE TO FRONTEND                                     │
│    {                                                        │
│      \"jobId\": \"uuid\",                                       │
│      \"status\": \"COMPLETE\",                                  │
│      \"data\": {                                              │
│        \"location\": {...},                                   │
│        \"dates\": {...},                                      │
│        \"images\": {...},                                     │
│        \"ndvi\": {...},                                       │
│        \"polygons\": {...},                                   │
│        \"stats\": {...},                                      │
│        \"meta\": {...}                                        │
│      }                                                      │
│    }                                                        │
└─────────────────────────────────────────────────────────────┘
    │
    ▼
Frontend Renders:
  - Map with overlays
  - Analytics charts
  - NDVI visualizations
  - Chat with AI summary
```

### Folder Structure

```
GeoLens/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── models.py              # Pydantic models for request/response
│   │   └── services/
│   │       ├── __init__.py
│   │       ├── geospatial_service.py   # Geocoding, Sentinel Hub, NDVI
│   │       ├── analysis_service.py     # Change detection, polygons
│   │       ├── chat_service.py         # Gemini integration
│   │       └── tts_service.py          # Text-to-speech (browser-based)
│   ├── server.py                  # FastAPI app with all endpoints
│   ├── requirements.txt           # Python dependencies
│   └── .env                       # Environment variables
│
├── frontend/
│   ├── public/
│   │   └── index.html            # HTML template
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/               # Shadcn UI components (button, card, etc.)
│   │   │   ├── LandingPage.jsx   # Hero page with search
│   │   │   ├── MainApp.jsx       # Main layout (chat + tabs)
│   │   │   ├── ChatPanel.jsx     # AI chat interface
│   │   │   ├── MapView.jsx       # Interactive map with layers
│   │   │   ├── AnalyticsView.jsx # 6-tab analytics dashboard
│   │   │   └── NDVIView.jsx      # 4-tab NDVI analysis
│   │   ├── store/
│   │   │   └── analysisStore.js  # Zustand state management
│   │   ├── lib/
│   │   │   ├── api.js            # Axios API client
│   │   │   ├── utils.js          # Helper functions
│   │   │   └── voiceService.js   # Multilingual voice/TTS
│   │   ├── App.js                # Root component
│   │   ├── App.css               # Component styles
│   │   └── index.css             # Global styles + Tailwind
│   ├── package.json              # Node dependencies
│   ├── tailwind.config.js        # Tailwind configuration
│   └── .env                      # Frontend environment variables
│
├── README.md                     # This file
└── .gitignore
```

---

## 🛠️ Tech Stack

### Frontend

| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 18.2+ | UI framework |
| **React Router** | 6+ | Client-side routing |
| **Tailwind CSS** | 3.3+ | Utility-first styling |
| **Shadcn UI** | Latest | Pre-built accessible components |
| **React Map GL** | 7+ | MapLibre GL wrapper for React |
| **MapLibre GL** | 3+ | Open-source map rendering |
| **Recharts** | 2.5+ | Chart library (Bar, Line, Pie, Radar, Area) |
| **React Markdown** | 8+ | Markdown rendering in chat |
| **Zustand** | 4+ | State management |
| **Axios** | 1.4+ | HTTP client |
| **Lucide React** | Latest | Icon library |

### Backend

| Technology | Version | Purpose |
|------------|---------|---------|
| **Python** | 3.9+ | Backend language |
| **FastAPI** | 0.100+ | Modern async web framework |
| **Uvicorn** | 0.23+ | ASGI server |
| **Motor** | 3.3+ | Async MongoDB driver |
| **sentinelhub** | 3.9+ | Sentinel Hub API SDK |
| **OpenCV** | 4.8+ | Image processing, change detection |
| **NumPy** | 1.24+ | Numerical operations |
| **Pillow** | 10.0+ | Image manipulation |
| **Shapely** | 2.0+ | Geometric operations for polygons |
| **httpx** | 0.24+ | Async HTTP client for Nominatim |
| **emergentintegrations** | Latest | Gemini 2.5 Pro integration |

### Third-Party APIs & Services

| Service | Purpose | Documentation |
|---------|---------|---------------|
| **Sentinel Hub** | Satellite imagery (Sentinel-2 L2A) | [docs.sentinel-hub.com](https://docs.sentinel-hub.com) |
| **Nominatim** | Geocoding (OpenStreetMap) | [nominatim.org](https://nominatim.org) |
| **ESRI ArcGIS** | Satellite basemap + labels | [esri.com](https://developers.arcgis.com) |
| **Gemini 2.5 Pro** | AI chat via Emergent LLM key | Emergent Integrations |
| **Web Speech API** | Browser-based voice input/TTS | [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API) |

### Database

| Technology | Purpose |
|------------|---------|
| **MongoDB** | Store analysis jobs, chat history |

### DevOps & Tools

- **Supervisor** (process management)
- **Git** (version control)
- **Postman** (API testing)
- **Docker** (containerization - optional)

---

## ⚙️ Environment Setup

### Backend Environment Variables

Create `/app/backend/.env`:

```bash
# MongoDB
MONGO_URL=\"mongodb://localhost:27017\"
DB_NAME=\"geolens_db\"

# CORS
CORS_ORIGINS=\"*\"

# Sentinel Hub Credentials
# Get yours from: https://apps.sentinel-hub.com/dashboard/#/account/settings
SH_CLIENT_ID=\"your-sentinel-hub-client-id\"
SH_CLIENT_SECRET=\"your-sentinel-hub-client-secret\"

# Emergent LLM Key (for Gemini 2.5 Pro)
EMERGENT_LLM_KEY=\"sk-emergent-your-key-here\"

# Fallback Mode (set to \"true\" to use synthetic data when Sentinel unavailable)
SENTINEL_FALLBACK=\"false\"
```

### Frontend Environment Variables

Create `/app/frontend/.env`:

```bash
# Backend API URL
REACT_APP_BACKEND_URL=\"http://localhost:8001\"
```

### Example `.env.example` Files

**Backend:**
```bash
MONGO_URL=\"mongodb://localhost:27017\"
DB_NAME=\"geolens_db\"
CORS_ORIGINS=\"*\"
SH_CLIENT_ID=\"\"
SH_CLIENT_SECRET=\"\"
EMERGENT_LLM_KEY=\"\"
SENTINEL_FALLBACK=\"false\"
```

**Frontend:**
```bash
REACT_APP_BACKEND_URL=\"http://localhost:8001\"
```

### How Environment Variables Are Loaded

**Backend:**
- Uses `python-dotenv` to load `.env` file
- Variables accessed via `os.environ.get('VAR_NAME')`
- Loaded at application startup in `server.py`

**Frontend:**
- React automatically loads `.env` files
- Variables must be prefixed with `REACT_APP_`
- Accessed via `process.env.REACT_APP_VAR_NAME`
- Embedded at build time (not runtime)

### Obtaining API Keys

#### Sentinel Hub
1. Sign up at [Sentinel Hub](https://apps.sentinel-hub.com)
2. Create a new OAuth client
3. Copy `Client ID` and `Client Secret`
4. Free tier: 30,000 processing units/month

#### Emergent LLM Key
- Provided by Emergent platform
- Supports OpenAI, Anthropic, and Google models
- Used for Gemini 2.5 Pro in this project

---

## 📡 Backend Documentation

### API Overview

Base URL: `http://localhost:8001/api`

All endpoints return JSON responses with appropriate HTTP status codes.

### Endpoints

#### 1. Health Check

```http
GET /api/v1/health
```

**Description:** Check backend health and configuration status.

**Response:**
```json
{
  \"status\": \"healthy\",
  \"sentinel_configured\": true,
  \"fallback_mode\": false
}
```

**Example:**
```bash
curl http://localhost:8001/api/v1/health
```

---

#### 2. Search Places

```http
GET /api/v1/search?q={query}&limit={limit}
```

**Description:** Search for locations using Nominatim geocoding.

**Parameters:**
- `q` (string, required): Location query (e.g., \"Paris\", \"Tokyo, Japan\")
- `limit` (integer, optional): Max results (default: 5)

**Response:**
```json
[
  {
    \"display_name\": \"Paris, Île-de-France, France\",
    \"lat\": 48.8566,
    \"lon\": 2.3522,
    \"importance\": 0.87,
    \"type\": \"city\",
    \"boundingbox\": [48.8155, 48.9022, 2.2241, 2.4699]
  }
]
```

**Example:**
```bash
curl \"http://localhost:8001/api/v1/search?q=London&limit=3\"
```

**Error Handling:**
- Returns empty array `[]` if no results found
- Never returns 404
- Logs errors but doesn't expose to client

---

#### 3. Analysis Preview

```http
POST /api/v1/analyze/preview
Content-Type: application/json
```

**Description:** Get bounding box and area estimate without running full analysis.

**Request Body:**
```json
{
  \"lat\": 48.8566,
  \"lon\": 2.3522,
  \"zoom_level\": \"city-wide\"
}
```

**Zoom Levels:**
- `neighborhood`: ±0.01° (~1.1 km)
- `district`: ±0.03° (~3.3 km)
- `city-wide`: ±0.1° (~11 km) [default]
- `regional`: ±0.3° (~33 km)
- `large-region`: ±0.5° (~55 km)

**Response:**
```json
{
  \"center\": {
    \"lat\": 48.8566,
    \"lon\": 2.3522
  },
  \"bbox\": {
    \"north\": 48.9566,
    \"south\": 48.7566,
    \"east\": 2.4522,
    \"west\": 2.2522
  },
  \"area_km2\": 121.0
}
```

**Example:**
```bash
curl -X POST http://localhost:8001/api/v1/analyze/preview \
  -H \"Content-Type: application/json\" \
  -d '{\"lat\": 40.7128, \"lon\": -74.0060, \"zoom_level\": \"city-wide\"}'
```

---

#### 4. Run Full Analysis

```http
POST /api/v1/analyze
Content-Type: application/json
```

**Description:** Run complete satellite analysis with NDVI and change detection.

**Request Body:**
```json
{
  \"lat\": 48.8566,
  \"lon\": 2.3522,
  \"location_name\": \"Paris, France\",
  \"zoom_level\": \"city-wide\",
  \"date_before\": \"2023-01-01\",
  \"date_after\": \"2024-01-01\"
}
```

**Parameters:**
- `lat` (float, optional): Latitude
- `lon` (float, optional): Longitude
- `location_name` (string, optional): Location name (geocoded if lat/lon not provided)
- `zoom_level` (string, optional): Analysis area size
- `date_before` (string, optional): Before date (YYYY-MM-DD)
- `date_after` (string, optional): After date (YYYY-MM-DD)

**Note:** Either `lat`+`lon` OR `location_name` must be provided. Dates are auto-selected if not provided.

**Response:**
```json
{
  \"jobId\": \"550e8400-e29b-41d4-a716-446655440000\",
  \"status\": \"COMPLETE\",
  \"progress\": 100,
  \"data\": {
    \"location\": {
      \"lat\": 48.8566,
      \"lon\": 2.3522,
      \"display_name\": \"Paris, Île-de-France, France\"
    },
    \"bounds\": {
      \"north\": 48.9566,
      \"south\": 48.7566,
      \"east\": 2.4522,
      \"west\": 2.2522
    },
    \"dates\": {
      \"before\": \"2023-01-15\",
      \"after\": \"2024-01-20\"
    },
    \"images\": {
      \"before_image_base64\": \"data:image/jpeg;base64,...\",
      \"after_image_base64\": \"data:image/jpeg;base64,...\",
      \"mask_base64\": \"data:image/jpeg;base64,...\",
      \"mask_geotiff_base64\": \"\"
    },
    \"polygons\": {
      \"type\": \"FeatureCollection\",
      \"features\": [
        {
          \"type\": \"Feature\",
          \"geometry\": {
            \"type\": \"Polygon\",
            \"coordinates\": [[[2.3522, 48.8566], ...]]
          },
          \"properties\": {
            \"area_pixels\": 15000,
            \"change_detected\": true
          }
        }
      ]
    },
    \"ndvi\": {
      \"before\": {
        \"stats\": {
          \"mean\": 0.45,
          \"std\": 0.12,
          \"min\": -0.2,
          \"max\": 0.8,
          \"median\": 0.48
        },
        \"image_base64\": \"data:image/jpeg;base64,...\"
      },
      \"after\": {
        \"stats\": {
          \"mean\": 0.42,
          \"std\": 0.13,
          \"min\": -0.18,
          \"max\": 0.75,
          \"median\": 0.44
        },
        \"image_base64\": \"data:image/jpeg;base64,...\"
      },
      \"difference\": {
        \"image_base64\": \"data:image/jpeg;base64,...\"
      }
    },
    \"stats\": {
      \"total_pixels\": 262144,
      \"changed_pixels\": 12500,
      \"change_percentage\": 4.77,
      \"unchanged_pixels\": 249644
    },
    \"meta\": {
      \"sentinel\": {
        \"used\": true,
        \"resolution_m\": 10
      },
      \"model\": {
        \"used\": false,
        \"name\": \"simple_diff\"
      },
      \"fallback\": false
    }
  }
}
```

**Example:**
```bash
curl -X POST http://localhost:8001/api/v1/analyze \
  -H \"Content-Type: application/json\" \
  -d '{
    \"location_name\": \"Tokyo, Japan\",
    \"zoom_level\": \"city-wide\"
  }'
```

**Processing Time:** 10-30 seconds depending on area size and Sentinel Hub response time.

**Error Handling:**
- `400`: Invalid request (missing lat/lon or location_name)
- `404`: Location not found during geocoding
- `500`: Analysis failed (Sentinel Hub error, processing error)

---

#### 5. Chat with AI

```http
POST /api/v1/chat
Content-Type: application/json
```

**Description:** Send a message to Gemini AI with analysis context.

**Request Body:**
```json
{
  \"session_id\": \"user-session-123\",
  \"message\": \"What are the main findings?\",
  \"context\": {
    \"location\": \"Paris, France\",
    \"dates\": {
      \"before\": \"2023-01-15\",
      \"after\": \"2024-01-20\"
    },
    \"change_percentage\": 4.77,
    \"ndvi_before\": 0.45,
    \"ndvi_after\": 0.42
  }
}
```

**Response:**
```json
{
  \"response\": \"Based on the analysis of Paris, France from January 2023 to January 2024, I found some interesting changes! About 4.8% of the land cover changed during this period. The vegetation health slightly declined - the NDVI dropped from 0.45 to 0.42, which suggests some loss of green spaces or vegetation stress. This could be due to urban development, seasonal changes, or environmental factors. Would you like me to explain what specific areas changed the most?\",
  \"session_id\": \"user-session-123\"
}
```

**Example:**
```bash
curl -X POST http://localhost:8001/api/v1/chat \
  -H \"Content-Type: application/json\" \
  -d '{
    \"session_id\": \"test-123\",
    \"message\": \"Tell me about the vegetation changes\",
    \"context\": {\"location\": \"Paris\"}
  }'
```

**Features:**
- Maintains conversation history via `session_id`
- Context-aware responses based on analysis data
- Human-friendly, conversational tone
- Supports follow-up questions

---

#### 6. Text-to-Speech

```http
POST /api/v1/tts
Content-Type: application/json
```

**Description:** Placeholder endpoint for TTS (frontend uses browser's SpeechSynthesis API).

**Request Body:**
```json
{
  \"text\": \"Hello, this is a test\",
  \"lang\": \"en\"
}
```

**Response:**
```json
{
  \"format\": \"browser\",
  \"audio_base64\": \"\"
}
```

**Note:** TTS is handled client-side using Web Speech API for better performance and language support.

---

### Backend Service Details

#### GeospatialService

**Purpose:** Handle geocoding, Sentinel Hub integration, and NDVI computation.

**Key Methods:**
- `search_places(query, limit)`: Search via Nominatim
- `geocode_location(query)`: Get coordinates for a location
- `calculate_bbox(lat, lon, zoom_level)`: Generate bounding box
- `find_cloud_free_dates(bbox, days_back)`: Query Sentinel Hub Catalog for cloud-free imagery
- `get_satellite_image(bbox, date, resolution)`: Fetch RGB satellite imagery
- `get_ndvi_data(bbox, date, resolution)`: Fetch NIR/Red bands and compute NDVI
- `calculate_ndvi(red_band, nir_band)`: NDVI formula implementation

**NDVI Formula:**
```
NDVI = (NIR - Red) / (NIR + Red)
```

**Sentinel Hub Configuration:**
- Uses official `sentinelhub` Python library
- Authenticates with OAuth2 (client credentials flow)
- Queries `SENTINEL2_L2A` data collection
- Filters clouds: `eo:cloud_cover < 20`
- Default resolution: 10m (configurable)

**Fallback Mode:**
When `SENTINEL_FALLBACK=true` or credentials invalid:
- Generates synthetic RGB images
- Generates synthetic NDVI arrays
- Returns realistic-looking but fake data
- Useful for testing without API quotas

---

#### AnalysisService

**Purpose:** Change detection, polygon extraction, image processing.

**Key Methods:**
- `detect_changes_simple(img_before, img_after, threshold)`: Absolute difference change detection
- `detect_changes_unet(img_before, img_after)`: U-Net model-based detection (stub)
- `array_to_base64(arr, format)`: Convert NumPy array to base64 string
- `mask_to_polygons(mask, bbox, min_area)`: Extract polygons from binary mask
- `calculate_change_statistics(mask)`: Compute change percentage
- `colorize_ndvi(ndvi_array)`: Apply JET colormap for visualization
- `create_ndvi_difference(ndvi_before, ndvi_after)`: Compute NDVI difference image

**Change Detection Algorithm:**
1. Convert both images to grayscale
2. Compute absolute difference
3. Apply threshold (default: 30)
4. Morphological closing (remove noise)
5. Morphological opening (remove small objects)

**Polygon Extraction:**
1. Find contours using OpenCV `findContours`
2. Filter by minimum area (default: 100 pixels)
3. Simplify contours using Douglas-Peucker algorithm
4. Convert pixel coordinates to geographic coordinates
5. Generate GeoJSON `FeatureCollection`

**Image Optimization:**
- Resize to max 512x512 pixels
- Convert to JPEG with 70% quality
- Base64 encode for transport
- Reduces payload size significantly

---

#### ChatService

**Purpose:** Integrate with Gemini 2.5 Pro for conversational AI.

**Key Methods:**
- `get_analysis_summary(session_id, analysis_data)`: Generate initial analysis summary
- `chat_with_context(session_id, user_message, context)`: Handle follow-up questions

**Features:**
- Maintains conversation history per session
- Context-aware responses about analysis results
- Conversational tone (no technical jargon)
- Handles multi-turn conversations

**Example Prompt Engineering:**
```python
system_message = \"\"\"You are GeoLens AI, a friendly geospatial analyst. 
Speak naturally, like chatting with a colleague.
Focus on what's happening to the area in plain English.
Avoid technical jargon unless asked.\"\"\"
```

---

#### TTSService

**Purpose:** Placeholder for future server-side TTS (currently frontend-based).

**Current Implementation:**
- Returns empty response
- Frontend uses browser's `window.speechSynthesis`
- Supports 10 languages with native voices

---

### Error Handling & Fallback

#### Sentinel Hub Errors

**Scenarios:**
1. Invalid credentials
2. Rate limit exceeded
3. No imagery available for dates
4. Network timeout

**Fallback Strategy:**
```python
try:
    # Attempt Sentinel Hub request
    images = request.get_data()
except Exception as e:
    logger.warning(f\"Sentinel Hub failed: {e}\")
    # Generate synthetic data
    fallback_data = analysis_service.generate_fallback_data(bbox)
    use_fallback = True
```

**Fallback Data:**
- Random RGB images with realistic colors
- Synthetic NDVI values (0.2 to 0.7 range)
- Artificial change patterns
- Marked with `meta.fallback = true`

#### Geocoding Errors

**Scenarios:**
- Location not found
- Ambiguous query
- Nominatim rate limit

**Handling:**
- Returns empty array for search
- Returns 404 for analyze if location can't be resolved
- Suggests using lat/lon instead

#### Model Loading Errors

**Current Implementation:**
- U-Net model is optional
- Falls back to simple change detection
- Logs warning but doesn't fail

---

### Caching Strategy

**Current Implementation:**
- Analysis results stored in MongoDB with `job_id`
- No caching of Sentinel Hub imagery (to save quota)
- Chat messages stored per session

**Future Improvements:**
- Redis cache for recent analysis results
- Image cache with TTL (Time To Live)
- Tile caching for map performance

---

## 🎨 Frontend Documentation

### Component Architecture

```
App.js (Root)
  │
  ├── LandingPage
  │   ├── Search Bar
  │   ├── Voice Input
  │   ├── Language Selector
  │   └── Feature Cards
  │
  └── MainApp (after query submitted)
      ├── ChatPanel (Left 35%)
      │   ├── Message List
      │   ├── Voice Input
      │   ├── Language Selector
      │   └── TTS Controls
      │
      └── Content Tabs (Right 65%)
          ├── MapView
          │   ├── MapLibre GL Map
          │   ├── Image Overlays
          │   ├── Polygon Layer
          │   ├── Layer Controls
          │   └── Location Info
          │
          ├── AnalyticsView (6 tabs)
          │   ├── Overview
          │   ├── Satellite Data
          │   ├── Temporal Analysis
          │   ├── Impact Assessment
          │   ├── Vegetation Analysis
          │   └── Technical Details
          │
          └── NDVIView (4 tabs)
              ├── Visual Analysis
              ├── Statistics
              ├── Distribution
              └── Trends
```

### State Management (Zustand)

**Store:** `/app/frontend/src/store/analysisStore.js`

**State Variables:**
```javascript
{
  analysisData: null,           // Full analysis response
  isAnalyzing: false,           // Loading state
  error: null,                  // Error message
  fallbackMode: false,          // Using synthetic data
  selectedLocation: null,       // Current location
  activeTab: 'map',            // Active tab (map/analytics/ndvi)
  mapCenter: null,             // Map center coordinates
  mapBounds: null,             // Map bounding box
  chatMessages: [],            // Chat history
  sessionId: null              // Chat session ID
}
```

**Actions:**
- `setAnalysisData(data)`
- `setIsAnalyzing(status)`
- `addChatMessage(message)`
- `replaceChatMessage(oldContent, newMessage)`
- `setActiveTab(tab)`
- `reset()` - Clear all state

### Data Flow

#### 1. User Searches Location

```
LandingPage
  └─> Search Input (debounced 300ms)
      └─> API: GET /api/v1/search?q={query}
          └─> Update dropdown with results
              └─> User selects location
                  └─> Navigate to MainApp with query
```

#### 2. Analysis Starts

```
MainApp (useEffect)
  └─> addChatMessage({ role: 'user', content: 'Analyze Paris' })
      └─> addChatMessage({ role: 'assistant', content: 'loading' })
          └─> API: POST /api/v1/analyze { location_name: 'Paris' }
              │
              ├─> Loading overlay shown on map
              │
              └─> On success:
                  ├─> setAnalysisData(response.data)
                  ├─> setMapCenter(location)
                  ├─> replaceChatMessage('loading', AI summary)
                  └─> Remove loading overlay
```

#### 3. Map Renders

```
MapView (useEffect)
  └─> analysisData available
      │
      ├─> Fit map to bounds
      │
      ├─> Add satellite image overlay (before/after)
      │   └─> <Source type=\"image\" url={base64} coordinates={bounds} />
      │       └─> <Layer type=\"raster\" />
      │
      ├─> Add change mask overlay
      │   └─> <Source type=\"image\" url={maskBase64} />
      │       └─> <Layer type=\"raster\" opacity={0.7} />
      │
      └─> Add polygon overlay
          └─> <Source type=\"geojson\" data={polygons} />
              ├─> <Layer type=\"fill\" fill-color=\"#a855f7\" />
              └─> <Layer type=\"line\" line-color=\"#00eaff\" />
```

#### 4. Analytics Renders

```
AnalyticsView
  └─> Extract data from analysisData
      │
      ├─> KPI Cards (change %, total area, etc.)
      │
      ├─> Overview Tab
      │   ├─> Pie Chart (change distribution)
      │   └─> Bar Chart (NDVI comparison)
      │
      ├─> Satellite Data Tab
      │   ├─> Before/After/Split toggle
      │   └─> Metadata display
      │
      └─> Other tabs with various charts...
```

#### 5. User Asks Question

```
ChatPanel
  └─> User types message
      └─> handleSend()
          ├─> addChatMessage({ role: 'user', content: message })
          │
          └─> API: POST /api/v1/chat { 
              session_id, 
              message, 
              context: { location, change_percentage, ndvi }
            }
              └─> addChatMessage({ role: 'assistant', content: aiResponse })
```

### Map Implementation Details

**Library:** `react-map-gl` (MapLibre wrapper)

**Basemap:**
```javascript
// Hybrid satellite + labels
mapStyle={{
  version: 8,
  sources: {
    'satellite': {
      type: 'raster',
      tiles: ['https://server.arcgisonline.com/.../World_Imagery/.../tile/{z}/{y}/{x}']
    },
    'labels': {
      type: 'raster',
      tiles: ['https://server.arcgisonline.com/.../World_Boundaries_and_Places/.../tile/{z}/{y}/{x}']
    }
  },
  layers: [
    { id: 'satellite-layer', type: 'raster', source: 'satellite' },
    { id: 'labels-layer', type: 'raster', source: 'labels' }
  ]
}}
```

**Image Overlays:**
```javascript
<Source
  type=\"image\"
  url={showBefore ? beforeImage : afterImage}
  coordinates={[
    [bounds.west, bounds.north],
    [bounds.east, bounds.north],
    [bounds.east, bounds.south],
    [bounds.west, bounds.south]
  ]}
>
  <Layer id=\"satellite-image\" type=\"raster\" paint={{ 'raster-opacity': 0.9 }} />
</Source>
```

**Polygon Overlays:**
```javascript
<Source type=\"geojson\" data={polygons}>
  <Layer id=\"polygons-fill\" type=\"fill\" paint={{ 'fill-color': '#a855f7', 'fill-opacity': 0.3 }} />
  <Layer id=\"polygons-outline\" type=\"line\" paint={{ 'line-color': '#00eaff', 'line-width': 2 }} />
</Source>
```

**Auto-Zoom:**
```javascript
useEffect(() => {
  if (analysisData?.bounds && mapRef.current) {
    const bounds = analysisData.bounds;
    mapRef.current.fitBounds(
      [[bounds.west, bounds.south], [bounds.east, bounds.north]],
      { padding: 40, duration: 1000 }
    );
  }
}, [analysisData]);
```

### Voice & TTS Implementation

**Library:** Browser native Web Speech API

**Voice Input:**
```javascript
// Initialize
const recognition = new window.webkitSpeechRecognition();
recognition.lang = selectedLanguage; // e.g., 'es-ES', 'fr-FR'
recognition.continuous = false;
recognition.interimResults = false;

// Start listening
recognition.start();

// Handle result
recognition.onresult = (event) => {
  const transcript = event.results[0][0].transcript;
  setMessage(transcript);
};
```

**Text-to-Speech:**
```javascript
// Create utterance
const utterance = new SpeechSynthesisUtterance(text);
utterance.lang = selectedLanguage;
utterance.rate = 0.9;
utterance.pitch = 1.0;
utterance.volume = 1.0;

// Find voice for language
const voices = window.speechSynthesis.getVoices();
const voice = voices.find(v => v.lang.startsWith(selectedLanguage.split('-')[0]));
if (voice) utterance.voice = voice;

// Speak
window.speechSynthesis.speak(utterance);

// Stop
window.speechSynthesis.cancel();
```

**Supported Languages:**
1. English (US) - en-US
2. English (UK) - en-GB
3. Spanish - es-ES
4. French - fr-FR
5. German - de-DE
6. Italian - it-IT
7. Portuguese - pt-PT
8. Japanese - ja-JP
9. Chinese - zh-CN
10. Hindi - hi-IN

### Responsive Design

**Breakpoints:**
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

**Layout Adaptations:**
- Landing: 1-column → 3-column grid for features
- MainApp: Stacked (chat → content) on mobile, side-by-side on desktop
- Analytics: 1-column → 2-column → 3-column grids
- NDVI: Single column images → 3-column grid

### Dark Theme Implementation

**Global Styles:**
```css
body {
  background: #000000; /* Pure black */
  color: rgba(255, 255, 255, 0.9);
}

.glass-card {
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.15);
}
```

**Accent Colors:**
- Purple: `#a855f7`
- Cyan: `#00eaff`
- Yellow: `#ffd369`
- Green: `#4ade80`
- Red: `#ef4444`

---

## 🚀 Running Locally

### Prerequisites

- **Python** 3.9+
- **Node.js** 16+
- **MongoDB** 4.4+ (running on localhost:27017)
- **Git**

### Step 1: Clone Repository

```bash
git clone https://github.com/yourusername/geolens.git
cd geolens
```

### Step 2: Backend Setup

```bash
# Navigate to backend
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On macOS/Linux:
source venv/bin/activate
# On Windows:
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env
# Edit .env with your credentials
nano .env
```

**Update `.env`:**
```bash
SH_CLIENT_ID=\"your-sentinel-hub-client-id\"
SH_CLIENT_SECRET=\"your-sentinel-hub-client-secret\"
EMERGENT_LLM_KEY=\"your-emergent-llm-key\"
```

**Start Backend:**
```bash
# Development mode (with auto-reload)
uvicorn server:app --reload --host 0.0.0.0 --port 8001

# Production mode
uvicorn server:app --host 0.0.0.0 --port 8001 --workers 4
```

Backend will be available at: **http://localhost:8001**

API docs: **http://localhost:8001/docs** (Swagger UI)

---

### Step 3: Frontend Setup

```bash
# Navigate to frontend (in new terminal)
cd frontend

# Install dependencies
yarn install
# or: npm install

# Create .env file
cp .env.example .env
# Edit .env
nano .env
```

**Update `.env`:**
```bash
REACT_APP_BACKEND_URL=\"http://localhost:8001\"
```

**Start Frontend:**
```bash
# Development mode (with hot reload)
yarn start
# or: npm start

# Production build
yarn build
# or: npm run build
```

Frontend will be available at: **http://localhost:3000**

---

### Step 4: Verify Setup

1. **Health Check:**
```bash
curl http://localhost:8001/api/v1/health
```

Expected output:
```json
{\"status\":\"healthy\",\"sentinel_configured\":true,\"fallback_mode\":false}
```

2. **Search Test:**
```bash
curl \"http://localhost:8001/api/v1/search?q=Paris&limit=1\"
```

3. **Frontend:**
- Open http://localhost:3000
- Search for \"Tokyo, Japan\"
- Click \"Analyze\"
- Wait for analysis to complete (~15-30 seconds)
- Explore Map, Analytics, and NDVI tabs

---

### Running Without Sentinel Hub

To test without Sentinel Hub credentials:

1. Set `SENTINEL_FALLBACK=\"true\"` in `/app/backend/.env`
2. Restart backend
3. System will use synthetic data instead

**Note:** Fallback data is realistic-looking but not real satellite imagery.

---

## 🧪 Testing

### Backend Tests

**Unit Tests:**
```bash
cd backend
pytest tests/ -v
```

**Test Coverage:**
```bash
pytest tests/ --cov=app --cov-report=html
```

**Manual API Tests:**

```bash
# Test search
curl \"http://localhost:8001/api/v1/search?q=London\"

# Test preview
curl -X POST http://localhost:8001/api/v1/analyze/preview \
  -H \"Content-Type: application/json\" \
  -d '{\"lat\": 51.5074, \"lon\": -0.1278, \"zoom_level\": \"city-wide\"}'

# Test full analysis
curl -X POST http://localhost:8001/api/v1/analyze \
  -H \"Content-Type: application/json\" \
  -d '{\"location_name\": \"Paris, France\"}' \
  > analysis_result.json

# Test chat
curl -X POST http://localhost:8001/api/v1/chat \
  -H \"Content-Type: application/json\" \
  -d '{
    \"session_id\": \"test-123\",
    \"message\": \"What changed?\",
    \"context\": {\"location\": \"Paris\"}
  }'
```

### Frontend Tests

**Component Tests:**
```bash
cd frontend
npm test
```

**E2E Tests (Playwright):**
```bash
npm run test:e2e
```

**Manual UI Tests:**

1. **Landing Page:**
   - [ ] Search autocomplete works
   - [ ] Voice input button functional
   - [ ] Language selector displays
   - [ ] Search results clickable

2. **Map View:**
   - [ ] India shown by default
   - [ ] Auto-zooms to analyzed location
   - [ ] Satellite imagery loads
   - [ ] Before/After toggle works
   - [ ] Layer controls collapsible
   - [ ] Polygons render correctly

3. **Analytics:**
   - [ ] 6 tabs load
   - [ ] Charts render without errors
   - [ ] Satellite Data tab shows before/after toggle
   - [ ] KPI cards display correct values

4. **NDVI:**
   - [ ] 4 tabs load
   - [ ] Before/After/Difference images display
   - [ ] Charts render
   - [ ] Health score shows

5. **Chat:**
   - [ ] Messages display
   - [ ] Voice input works
   - [ ] TTS speaks in selected language
   - [ ] Stop button works
   - [ ] Language selector changes voice

### Integration Test Script

```bash
#!/bin/bash
# integration_test.sh

echo \"=== GeoLens Integration Test ===\"

# 1. Health check
echo \"
1. Testing health endpoint...\"
HEALTH=$(curl -s http://localhost:8001/api/v1/health)
echo $HEALTH | grep -q \"healthy\" && echo \"✓ Health check passed\" || echo \"✗ Health check failed\"

# 2. Search
echo \"
2. Testing search...\"
SEARCH=$(curl -s \"http://localhost:8001/api/v1/search?q=Tokyo&limit=1\")
echo $SEARCH | grep -q \"Tokyo\" && echo \"✓ Search passed\" || echo \"✗ Search failed\"

# 3. Preview
echo \"
3. Testing preview...\"
PREVIEW=$(curl -s -X POST http://localhost:8001/api/v1/analyze/preview \
  -H \"Content-Type: application/json\" \
  -d '{\"lat\": 35.6762, \"lon\": 139.6503}')
echo $PREVIEW | grep -q \"bbox\" && echo \"✓ Preview passed\" || echo \"✗ Preview failed\"

# 4. Analysis
echo \"
4. Testing full analysis (this takes ~20 seconds)...\"
ANALYSIS=$(curl -s -X POST http://localhost:8001/api/v1/analyze \
  -H \"Content-Type: application/json\" \
  -d '{\"lat\": 35.6762, \"lon\": 139.6503, \"zoom_level\": \"district\"}')
echo $ANALYSIS | grep -q \"COMPLETE\" && echo \"✓ Analysis passed\" || echo \"✗ Analysis failed\"

echo \"
=== Integration test complete ===\"
```

Run:
```bash
chmod +x integration_test.sh
./integration_test.sh
```

---

## 🌐 Deployment

### Backend Deployment (Render/AWS/GCP)

#### Option 1: Render

1. Create `render.yaml`:
```yaml
services:
  - type: web
    name: geolens-backend
    env: python
    buildCommand: pip install -r requirements.txt
    startCommand: uvicorn server:app --host 0.0.0.0 --port $PORT
    envVars:
      - key: MONGO_URL
        sync: false
      - key: SH_CLIENT_ID
        sync: false
      - key: SH_CLIENT_SECRET
        sync: false
      - key: EMERGENT_LLM_KEY
        sync: false
```

2. Push to GitHub
3. Connect Render to repository
4. Add environment variables in Render dashboard
5. Deploy

#### Option 2: Docker

**Dockerfile:**
```dockerfile
FROM python:3.9-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 8001

CMD [\"uvicorn\", \"server:app\", \"--host\", \"0.0.0.0\", \"--port\", \"8001\"]
```

**Build & Run:**
```bash
docker build -t geolens-backend .
docker run -p 8001:8001 --env-file .env geolens-backend
```

### Frontend Deployment (Vercel)

1. **Build Configuration:**

`vercel.json`:
```json
{
  \"builds\": [
    {
      \"src\": \"package.json\",
      \"use\": \"@vercel/static-build\",
      \"config\": { \"distDir\": \"build\" }
    }
  ],
  \"routes\": [
    { \"src\": \"/(.*)\", \"dest\": \"/\" }
  ]
}
```

2. **Environment Variables:**
- Add `REACT_APP_BACKEND_URL` in Vercel dashboard
- Example: `https://geolens-backend.onrender.com`

3. **Deploy:**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
cd frontend
vercel --prod
```

### CORS Configuration

**Backend (server.py):**
```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        \"http://localhost:3000\",
        \"https://geolens.vercel.app\",
        \"https://your-custom-domain.com\"
    ],
    allow_credentials=True,
    allow_methods=[\"*\"],
    allow_headers=[\"*\"],
)
```

### HTTPS Requirements

- Backend: Use Nginx/Caddy reverse proxy with SSL certificate
- Frontend: Vercel provides HTTPS by default
- Sentinel Hub: Requires HTTPS for production usage

### Production Environment Variables

**Backend:**
```bash
MONGO_URL=\"mongodb+srv://user:pass@cluster.mongodb.net/geolens\"
CORS_ORIGINS=\"https://geolens.vercel.app,https://your-domain.com\"
SH_CLIENT_ID=\"production-client-id\"
SH_CLIENT_SECRET=\"production-secret\"
EMERGENT_LLM_KEY=\"production-key\"
SENTINEL_FALLBACK=\"false\"
```

**Frontend:**
```bash
REACT_APP_BACKEND_URL=\"https://geolens-api.onrender.com\"
```

---

## 🔧 Troubleshooting

### Common Issues & Solutions

#### 1. Invalid Sentinel Hub Credentials

**Error:**
```json
{\"detail\": \"Sentinel Hub credentials invalid\"}
```

**Solutions:**
- Verify `SH_CLIENT_ID` and `SH_CLIENT_SECRET` in `.env`
- Check credentials at https://apps.sentinel-hub.com/dashboard/#/account/settings
- Ensure OAuth client is active
- Try regenerating credentials
- As fallback: Set `SENTINEL_FALLBACK=\"true\"`

---

#### 2. Model Not Loading (U-Net)

**Error:**
```
WARNING: U-Net model not found at unet_model.h5
```

**Solution:**
- This is expected - U-Net model is optional
- System falls back to simple change detection
- To use U-Net: Train model and place at specified path
- Update `UNET_MODEL_PATH` in `.env` if needed

---

#### 3. Python Terminal Not Loading .env

**Error:**
```
KeyError: 'SH_CLIENT_ID'
```

**Solutions:**
- Ensure `.env` file exists in `/app/backend/`
- Check file is named exactly `.env` (not `.env.txt`)
- Verify `python-dotenv` is installed
- Load manually:
```python
from dotenv import load_dotenv
load_dotenv()
```

---

#### 4. 405 Method Not Allowed

**Error:**
```json
{\"detail\": \"Method Not Allowed\"}
```

**Solutions:**
- Check HTTP method (GET vs POST)
- Verify endpoint URL is correct
- Ensure `/api` prefix is included
- Example: `POST /api/v1/analyze` not `POST /v1/analyze`

---

#### 5. CORS Errors

**Error (in browser console):**
```
Access to fetch at 'http://localhost:8001' from origin 'http://localhost:3000' 
has been blocked by CORS policy
```

**Solutions:**
- Add frontend URL to `CORS_ORIGINS` in backend `.env`
- Restart backend after changing `.env`
- Verify CORS middleware is configured in `server.py`
- Check browser console for specific CORS error

---

#### 6. Module Not Found (Frontend)

**Error:**
```
Module not found: Can't resolve 'react-map-gl'
```

**Solutions:**
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
# or
yarn install
```

---

#### 7. Map Not Loading

**Symptoms:**
- Blank map area
- No satellite imagery

**Solutions:**
- Check browser console for errors
- Verify MapLibre GL CSS is imported
- Check `REACT_APP_BACKEND_URL` is set correctly
- Ensure ESRI tile URLs are accessible
- Try hard refresh: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)

---

#### 8. NDVI Images Not Rendering

**Symptoms:**
- \"Processing...\" shown indefinitely
- Empty image areas

**Solutions:**
- Check backend logs for NDVI computation errors
- Verify OpenCV is installed: `pip list | grep opencv`
- Check if `colorize_ndvi` uses valid colormap (COLORMAP_JET)
- Ensure base64 strings are properly formatted
- Check browser console for image loading errors

---

#### 9. GeoTIFF Parse Errors

**Error:**
```
Failed to parse GeoTIFF
```

**Solutions:**
- Verify `rasterio` is installed
- Check bounding box coordinates are valid
- Ensure mask array dimensions match
- GeoTIFF generation is currently a placeholder - use PNG masks instead

---

#### 10. Chat Not Responding

**Symptoms:**
- Loading spinner indefinitely
- No AI response

**Solutions:**
- Check `EMERGENT_LLM_KEY` is set
- Verify backend logs for Gemini API errors
- Check network connectivity
- Ensure `emergentintegrations` library is installed
- Test API key with simple request

---

#### 11. Voice Input Not Working

**Symptoms:**
- Microphone button doesn't respond
- No speech recognition

**Solutions:**
- Grant microphone permission in browser
- Use HTTPS (Web Speech API requires secure context)
- Check browser compatibility (Chrome/Edge work best)
- Verify `webkitSpeechRecognition` is available
- Try different browser

---

#### 12. TTS Not Speaking

**Symptoms:**
- Speak button clicked but no audio
- Stop button shows but no speech

**Solutions:**
- Check browser TTS support: `window.speechSynthesis`
- Wait for voices to load (may take 1-2 seconds)
- Check system audio volume
- Try different language
- Restart browser if voices don't load

---

#### 13. MongoDB Connection Failed

**Error:**
```
ServerSelectionTimeoutError: localhost:27017
```

**Solutions:**
```bash
# Check if MongoDB is running
systemctl status mongodb
# or
brew services list | grep mongodb

# Start MongoDB
systemctl start mongodb
# or
brew services start mongodb

# Update MONGO_URL in .env if needed
```

---

#### 14. Port Already in Use

**Error:**
```
Error: listen EADDRINUSE: address already in use :::8001
```

**Solutions:**
```bash
# Find process using port
lsof -i :8001

# Kill process
kill -9 <PID>

# Or use different port
uvicorn server:app --port 8002
```

---

#### 15. Frontend Build Fails

**Error:**
```
FATAL ERROR: Ineffective mark-compacts near heap limit
```

**Solutions:**
```bash
# Increase Node.js memory
export NODE_OPTIONS=\"--max-old-space-size=4096\"
npm run build

# Or use production dependencies only
npm install --production
npm run build
```

---

## 🗺️ Roadmap

### Phase 1: Core Enhancements (Q1 2024)
- [ ] Implement U-Net model training pipeline
- [ ] Add real-time analysis queue with Celery
- [ ] Implement Redis caching for faster responses
- [ ] Add user authentication (JWT)
- [ ] Save analysis history to user accounts
- [ ] Export analysis reports as PDF

### Phase 2: Advanced Features (Q2 2024)
- [ ] Time-series NDVI analysis (3+ dates)
- [ ] Flood detection model
- [ ] Agricultural yield prediction
- [ ] Batch analysis for multiple locations
- [ ] Shareable analysis links
- [ ] Public API with rate limiting

### Phase 3: Scaling & ML (Q3 2024)
- [ ] GPU inference for faster processing
- [ ] Fine-tune custom change detection model
- [ ] Integrate Sentinel-1 (SAR) data
- [ ] Add Landsat 8/9 support
- [ ] Implement semantic segmentation (buildings, roads, vegetation)
- [ ] Mobile app (React Native)

### Phase 4: Enterprise (Q4 2024)
- [ ] Multi-user organization accounts
- [ ] Private data upload support
- [ ] Custom model training interface
- [ ] White-label solution
- [ ] SLA monitoring dashboard
- [ ] Compliance certifications (GDPR, SOC 2)

### Future Ideas
- 🌊 Flood impact assessment
- 🔥 Wildfire damage analysis
- 🏗️ Construction progress monitoring
- 🌾 Crop health monitoring (precision agriculture)
- 🌳 Forest carbon stock estimation
- 🏙️ Urban heat island detection
- 🌍 Global deforestation alerts

---

## 📜 Credits & License

### Project Information

**GeoLens** — A Multi-Modal Earth Analyst  
Version: 1.0.0  
Author: [Your Name]  
GitHub: [https://github.com/yourusername/geolens](https://github.com/yourusername/geolens)  
License: MIT

### Third-Party Services

#### Sentinel Hub
- **Purpose:** Satellite imagery (Sentinel-2 L2A data)
- **License:** Commercial use requires paid plan
- **Attribution:** Contains modified Copernicus Sentinel data [Year]
- **Documentation:** [docs.sentinel-hub.com](https://docs.sentinel-hub.com)
- **Free Tier:** 30,000 processing units/month

#### Nominatim (OpenStreetMap)
- **Purpose:** Geocoding and location search
- **License:** ODbL (Open Database License)
- **Attribution:** © OpenStreetMap contributors
- **Usage Policy:** Max 1 request/second, must include User-Agent
- **Documentation:** [nominatim.org](https://nominatim.org)

#### ESRI ArcGIS Online
- **Purpose:** Satellite basemap tiles
- **License:** Free for non-commercial use
- **Attribution:** Source: Esri, Maxar, Earthstar Geographics
- **Terms:** [esri.com/en-us/legal/terms/full-master-agreement](https://www.esri.com/en-us/legal/terms/full-master-agreement)

#### Gemini 2.5 Pro (via Emergent Integrations)
- **Purpose:** AI-powered conversational interface
- **License:** Emergent platform terms
- **Provider:** Google AI

### Open Source Libraries

#### Backend
- **FastAPI** - MIT License
- **sentinelhub** - MIT License
- **OpenCV** - Apache 2.0 License
- **Shapely** - BSD License
- **Pillow** - HPND License
- **NumPy** - BSD License

#### Frontend
- **React** - MIT License
- **MapLibre GL JS** - BSD 3-Clause License
- **Recharts** - MIT License
- **Tailwind CSS** - MIT License
- **Shadcn UI** - MIT License

### Dataset Acknowledgements

- **Sentinel-2 Imagery:** European Space Agency (ESA) Copernicus Programme
- **NDVI Methodology:** NASA Earth Observatory
- **Change Detection Algorithm:** Based on research from remote sensing community

### Model Architecture Credits

- **U-Net:** Ronneberger et al., 2015 - \"U-Net: Convolutional Networks for Biomedical Image Segmentation\"
- **NDVI Formula:** Rouse et al., 1974 - \"Monitoring Vegetation Systems in the Great Plains with ERTS\"

### Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Code of Conduct

This project follows the [Contributor Covenant Code of Conduct](https://www.contributor-covenant.org/version/2/0/code_of_conduct/).

### License

MIT License

Copyright (c) 2024 [Your Name]

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the \"Software\"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

---

## 📞 Contact & Support

### Getting Help

- **Documentation:** [GitHub Wiki](https://github.com/yourusername/geolens/wiki)
- **Issues:** [GitHub Issues](https://github.com/yourusername/geolens/issues)
- **Discussions:** [GitHub Discussions](https://github.com/yourusername/geolens/discussions)
- **Email:** your.email@example.com

### Reporting Bugs

When reporting bugs, please include:
1. Operating system and version
2. Python/Node.js version
3. Steps to reproduce
4. Expected vs actual behavior
5. Screenshots (if UI-related)
6. Backend logs (if API-related)

### Feature Requests

Have an idea? [Open a feature request](https://github.com/yourusername/geolens/issues/new?template=feature_request.md) with:
1. Clear description of the feature
2. Use case / problem it solves
3. Proposed implementation (optional)

---

<div align=\"center\">

**⭐ Star this repo if you find it useful! ⭐**

Made with 💜 by developers for the Earth 🌍

</div>
"
