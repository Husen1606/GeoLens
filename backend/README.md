# GeoLens Backend - Setup and Installation Guide

## Overview
GeoLens Backend is a FastAPI-based REST API that provides satellite imagery analysis, NDVI calculations, change detection, and AI-powered insights for geospatial data.

## Tech Stack
- **Framework**: FastAPI (Python 3.11+)
- **Database**: MongoDB
- **AI/LLM**: OpenRouter API (Gemini 2.0 Flash), fallback to Google Gemini
- **Geospatial**: Sentinel Hub API for satellite imagery
- **Libraries**: 
  - `sentinelhub` - Satellite data access
  - `numpy`, `opencv-python` - Image processing
  - `emergentintegrations` - LLM chat integration
  - `aiohttp` - Async HTTP client

## Prerequisites
Before you begin, ensure you have the following installed:
- Python 3.11 or higher
- pip (Python package manager)
- MongoDB (running locally on port 27017)
- Git

## Installation Steps

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd geolens/backend
```

### 2. Create Virtual Environment
```bash
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

### 3. Install Dependencies
```bash
pip install -r requirements.txt
```

### 4. Set Up Environment Variables
Create a `.env` file in the `/app/backend` directory with the following configuration:

```bash
# Database Configuration
MONGO_URL="mongodb://localhost:27017"
DB_NAME="geolens_db"
CORS_ORIGINS="*"

# Sentinel Hub Credentials (for satellite imagery)
# Get your credentials at: https://www.sentinel-hub.com/
SH_CLIENT_ID="your_sentinel_hub_client_id"
SH_CLIENT_SECRET="your_sentinel_hub_client_secret"

# OpenRouter API Key (Primary - for AI chat)
# Get your key at: https://openrouter.ai/
OPENROUTER_API_KEY="sk-or-v1-your-openrouter-key"

# Google Gemini API Key (Fallback - optional)
# Get your key at: https://ai.google.dev/
GEMINI_API_KEY="your_gemini_api_key"

# Fallback Mode (set to "true" if you don't have Sentinel Hub credentials)
SENTINEL_FALLBACK="false"
```

### 5. Install MongoDB
If you don't have MongoDB installed:

**On macOS:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**On Ubuntu/Linux:**
```bash
sudo apt-get install -y mongodb
sudo systemctl start mongodb
sudo systemctl enable mongodb
```

**On Windows:**
Download and install from: https://www.mongodb.com/try/download/community

### 6. Verify MongoDB is Running
```bash
# Check if MongoDB is running
mongo --eval "db.version()"
# or
mongosh --eval "db.version()"
```

## Running the Backend

### Development Mode (with auto-reload)
```bash
cd /app/backend
uvicorn server:app --host 0.0.0.0 --port 8001 --reload
```

### Production Mode
```bash
cd /app/backend
uvicorn server:app --host 0.0.0.0 --port 8001
```

The API will be available at: `http://localhost:8001`

## API Documentation

Once the server is running, you can access:
- **Swagger UI**: http://localhost:8001/docs
- **ReDoc**: http://localhost:8001/redoc

## API Endpoints

### Core Endpoints
- `GET /api/v1/health` - Health check
- `GET /api/v1/search` - Search locations by name
- `POST /api/v1/analyze/preview` - Preview analysis area
- `POST /api/v1/analyze` - Run full satellite analysis
- `POST /api/v1/chat` - Chat with AI about analysis results

### Request Example
```bash
curl -X POST "http://localhost:8001/api/v1/analyze" \
  -H "Content-Type: application/json" \
  -d '{
    "location_name": "New York",
    "zoom_level": "city-wide"
  }'
```

## Configuration Details

### API Keys Required

#### 1. OpenRouter API Key (Recommended)
- Sign up at: https://openrouter.ai/
- Get API key from dashboard
- Free tier available: `google/gemini-2.0-flash-exp:free`
- Add to `.env`: `OPENROUTER_API_KEY="sk-or-v1-..."`

#### 2. Sentinel Hub (for real satellite imagery)
- Sign up at: https://www.sentinel-hub.com/
- Create OAuth client
- Add credentials to `.env`
- **Note**: If you don't have credentials, set `SENTINEL_FALLBACK="true"` to use demo data

#### 3. Google Gemini (Optional fallback)
- Get key at: https://ai.google.dev/
- Free tier available
- Add to `.env`: `GEMINI_API_KEY="..."`

### Date Range Configuration
The system analyzes satellite imagery with a **minimum 5-year time span**:
- Default: Searches for images from 5 years ago to present
- Automatically finds cloud-free dates within this period
- Can be overridden by providing specific dates in API requests

## Project Structure
```
backend/
├── app/
│   ├── models.py              # Pydantic models
│   └── services/
│       ├── analysis_service.py    # Image analysis & NDVI
│       ├── chat_service.py        # AI chat integration
│       ├── geospatial_service.py  # Satellite data & geocoding
│       ├── llm_service.py         # LLM for schemes generation
│       └── tts_service.py         # Text-to-speech
├── server.py                  # FastAPI app & routes
├── requirements.txt           # Python dependencies
├── .env                       # Environment variables (create this)
└── README.md                  # This file
```

## Troubleshooting

### MongoDB Connection Issues
```bash
# Check if MongoDB is running
sudo systemctl status mongodb  # Linux
brew services list | grep mongodb  # macOS

# Restart MongoDB
sudo systemctl restart mongodb  # Linux
brew services restart mongodb-community  # macOS
```

### Port Already in Use
```bash
# Find and kill process on port 8001
lsof -ti:8001 | xargs kill -9  # macOS/Linux
netstat -ano | findstr :8001   # Windows
```

### Import Errors
```bash
# Reinstall dependencies
pip install -r requirements.txt --force-reinstall
```

### Sentinel Hub API Errors
- Verify credentials in `.env`
- Check quota at: https://www.sentinel-hub.com/
- Enable fallback mode: `SENTINEL_FALLBACK="true"`

## Development Tips

### Enable Debug Logging
```python
# In server.py, add:
import logging
logging.basicConfig(level=logging.DEBUG)
```

### Test API with curl
```bash
# Health check
curl http://localhost:8001/api/v1/health

# Search location
curl "http://localhost:8001/api/v1/search?q=Paris&limit=5"

# Analyze (requires API keys)
curl -X POST http://localhost:8001/api/v1/analyze \
  -H "Content-Type: application/json" \
  -d '{"location_name": "Paris"}'
```

## Common Issues

### 1. "No API key found"
- Check `.env` file exists in `/app/backend`
- Verify `OPENROUTER_API_KEY` or `GEMINI_API_KEY` is set
- Restart the server after updating `.env`

### 2. "Sentinel Hub credentials not found"
- Set `SENTINEL_FALLBACK="true"` in `.env` to use demo data
- Or get real credentials from https://www.sentinel-hub.com/

### 3. "MongoDB connection failed"
- Ensure MongoDB is running: `mongosh` or `mongo`
- Check connection string in `.env`: `MONGO_URL="mongodb://localhost:27017"`

### 4. Date range showing wrong dates
- Verify the `find_cloud_free_dates()` function uses `days_back=1825`
- Check logs for "Auto-detected dates" messages

## Production Deployment

### Using Docker
```bash
# Build image
docker build -t geolens-backend .

# Run container
docker run -p 8001:8001 --env-file .env geolens-backend
```

### Using Supervisor (recommended)
```ini
[program:geolens-backend]
command=/path/to/venv/bin/uvicorn server:app --host 0.0.0.0 --port 8001
directory=/app/backend
autostart=true
autorestart=true
stderr_logfile=/var/log/geolens-backend.err.log
stdout_logfile=/var/log/geolens-backend.out.log
```

## Environment Variables Reference

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `MONGO_URL` | Yes | `mongodb://localhost:27017` | MongoDB connection string |
| `DB_NAME` | Yes | `geolens_db` | Database name |
| `OPENROUTER_API_KEY` | Recommended | - | OpenRouter API key for AI chat |
| `GEMINI_API_KEY` | Optional | - | Google Gemini API key (fallback) |
| `SH_CLIENT_ID` | Optional | - | Sentinel Hub client ID |
| `SH_CLIENT_SECRET` | Optional | - | Sentinel Hub client secret |
| `SENTINEL_FALLBACK` | No | `false` | Use demo data if true |
| `CORS_ORIGINS` | No | `*` | Allowed CORS origins |

## Support

For issues or questions:
1. Check the [API documentation](http://localhost:8001/docs)
2. Review logs in `/var/log/supervisor/backend.*.log`
3. Enable debug mode for detailed error messages

## License

[Your License Here]
