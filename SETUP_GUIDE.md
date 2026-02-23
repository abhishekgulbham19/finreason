# Complete Setup Guide - AI Financial Management System

This guide will walk you through setting up the entire AI-powered financial management system from scratch.

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Database Setup](#database-setup)
3. [Frontend Setup](#frontend-setup)
4. [AI Agent Setup](#ai-agent-setup)
5. [API Integration](#api-integration)
6. [Testing & Validation](#testing--validation)
7. [Running the Full System](#running-the-full-system)

## Prerequisites

### Required Software
- **Node.js**: 16.x or higher ([Download](https://nodejs.org))
- **Python**: 3.9 or higher ([Download](https://www.python.org))
- **Git**: For version control
- **PostgreSQL** (optional): If using local database instead of Supabase

### Required API Keys
- **Clerk**: Authentication service ([Get Keys](https://dashboard.clerk.com))
- **Google Gemini**: For receipt scanning ([Get Key](https://aistudio.google.com/app/apikey))
- **Anthropic Claude**: For AI reasoning ([Get Key](https://console.anthropic.com))
- **Supabase**: Database hosting ([Create Account](https://supabase.com))

## Database Setup

### Option A: Using Supabase (Recommended)

1. **Create Supabase Project**:
   - Go to [supabase.com](https://supabase.com)
   - Click "New Project"
   - Fill in project details
   - Wait for initialization (2-3 minutes)

2. **Get Connection Strings**:
   - Go to "Settings" → "Database"
   - Copy "Connection string" (PostgreSQL)
   - Copy both `DATABASE_URL` and `DIRECT_URL`

3. **Save to .env**:
```bash
DATABASE_URL="postgresql://..."
DIRECT_URL="postgresql://..."
```

### Option B: Local PostgreSQL

1. **Install PostgreSQL**
2. **Create Database**:
```bash
createdb finance_db
```

3. **Set Connection Strings**:
```bash
DATABASE_URL="postgresql://postgres:password@localhost:5432/finance_db"
DIRECT_URL="postgresql://postgres:password@localhost:5432/finance_db"
```

## Frontend Setup

### Step 1: Initialize Project

```bash
# Navigate to project root
cd ~/Desktop/financeeee-main

# Install dependencies
npm install --legacy-peer-deps
```

### Step 2: Configure Clerk Authentication

1. **Create Clerk Account**:
   - Go to [clerk.com](https://clerk.com)
   - Sign up and create organization
   - Create new application

2. **Copy Clerk Keys** to `.env`:
```
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
```

### Step 3: Setup Environment File

Create `.env` in project root with:

```bash
# Database
DATABASE_URL="postgresql://..."
DIRECT_URL="postgresql://..."

# Clerk Auth
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard

# AI Services
GEMINI_API_KEY=your_gemini_key
ANTHROPIC_API_KEY=your_anthropic_key
RESEND_API_KEY=optional_email_service
ARCJET_KEY=your_arcjet_key

# AI Agent Backend
AI_AGENT_URL=http://localhost:8000

# Environment
NODE_ENV=development
```

### Step 4: Run Database Migrations

```bash
# Generate and apply Prisma migrations
npx prisma migrate deploy

# Verify connection
npx prisma db push
```

### Step 5: Start Frontend Server

```bash
npm run dev
```

✅ Frontend will start at: **http://localhost:3000**

## AI Agent Setup

### Step 1: Python Virtual Environment

```bash
# Navigate to ai-agent directory
cd ai-agent

# Create virtual environment
python -m venv venv

# Activate (Windows)
venv\Scripts\activate

# Activate (macOS/Linux)
source venv/bin/activate
```

### Step 2: Install Dependencies

```bash
# Install all required packages
pip install -r requirements.txt

# Verify installation
pip list
```

**Expected packages:**
- fastapi
- uvicorn
- anthropic
- pandas
- scikit-learn
- yfinance
- sqlalchemy
- psycopg2-binary

### Step 3: Configure AI Agent Environment

Create `.env` in `ai-agent/` directory:

```bash
# API Keys
ANTHROPIC_API_KEY=sk-...
GEMINI_API_KEY=...

# Database (same as main app)
DATABASE_URL="postgresql://..."
DIRECT_URL="postgresql://..."

# AI Settings
AI_MODEL=claude-3-sonnet-20240229
TEMPERATURE=0.7
MAX_TOKENS=2048

# Thresholds
ANOMALY_THRESHOLD=2.0
BUDGET_WARNING_THRESHOLD=0.8

# Server
HOST=0.0.0.0
PORT=8000
LOG_LEVEL=INFO
```

### Step 4: Start AI Agent Server

```bash
# From ai-agent directory
python main.py

# OR with auto-reload
uvicorn main:app --reload --port 8000
```

✅ AI Agent API will start at: **http://localhost:8000**

## API Integration

### Verify Connections

1. **Check Frontend↔Database**:
```bash
# From project root
curl http://localhost:3000/api/seed  # Not a real endpoint, just for testing
```

2. **Check AI Agent Health**:
```bash
curl http://localhost:8000/health
```

**Expected Response:**
```json
{
  "status": "healthy",
  "service": "AI Financial Agent API",
  "version": "1.0.0"
}
```

3. **Test Spending Analysis Endpoint**:
```bash
curl -X POST http://localhost:8000/api/insights/spending-analysis \
  -H "Content-Type: application/json" \
  -d '{"user_id": "test-user-123", "days": 90}'
```

## Testing & Validation

### Run AI Agent Demos

```bash
# From ai-agent directory (with venv activated)
python cli.py
```

This will run demonstrations of:
- ✓ Spending Pattern Analysis
- ✓ Financial Health Scoring
- ✓ Budget Performance
- ✓ AI Insight Generation

### Test Receipt Scanner

1. Go to frontend: http://localhost:3000
2. Sign in with test credentials
3. Navigate to "Add Transaction"
4. Click "Scan Receipt with AI"
5. Upload a receipt image
6. Verify data extraction

**Expected Output:**
```json
{
  "amount": 25.99,
  "date": "2024-02-13",
  "description": "Grocery items",
  "category": "groceries",
  "merchantName": "Whole Foods"
}
```

### Verify All Features

- [ ] User authentication (sign up/sign in)
- [ ] Dashboard loads without errors
- [ ] Can create accounts
- [ ] Can add transactions
- [ ] Receipt scanner works
- [ ] AI insights display correctly
- [ ] Budget analysis shows data
- [ ] Financial health score calculated
- [ ] No console errors in browser dev tools

## Running the Full System

### Terminal Setup (Recommended: Use 3 terminals)

**Terminal 1 - Database (Supabase/PostgreSQL)**
```bash
# Verify database is running
# For Supabase: Visit dashboard to confirm active
# For Local: psql -U postgres
```

**Terminal 2 - Frontend**
```bash
cd ~/Desktop/financeeee-main
npm run dev
# Runs at http://localhost:3000
```

**Terminal 3 - AI Agent**
```bash
cd ~/Desktop/financeeee-main/ai-agent
source venv/bin/activate  # or: venv\Scripts\activate
python main.py
# Runs at http://localhost:8000
```

### Access Points

| Component | URL | Status |
|-----------|-----|--------|
| Frontend | http://localhost:3000 | ✅ |
| AI Agent | http://localhost:8000 | ✅ |
| Database | Supabase/Local | ✅ |
| Auth | Clerk | ✅ |

## Troubleshooting

### Issue: "Module not found" errors in Python

**Solution:**
```bash
# Activate venv first
source venv/bin/activate
# Then reinstall requirements
pip install -r requirements.txt
```

### Issue: "Cannot connect to database"

**Solution:**
1. Verify DATABASE_URL in .env
2. Check database is running
3. Test connection:
```bash
psql $DATABASE_URL -c "SELECT 1"
```

### Issue: "GEMINI_API_KEY not configured"

**Solution:**
1. Go to [Google Studios](https://aistudio.google.com/app/apikey)
2. Create API key
3. Add to `.env`: `GEMINI_API_KEY=your-key`

### Issue: CORS errors in browser console

**Solution:**
1. Verify `AI_AGENT_URL` in frontend .env
2. Check CORS middleware in `ai-agent/main.py`
3. Ensure both servers running on configured ports

### Issue: Clerk authentication not working

**Solution:**
1. Verify Clerk keys in .env
2. Check Clerk dashboard for origin whitelist
3. Add `http://localhost:3000` to allowed origins

## Next Steps

### Customize for Your Needs

1. **Adjust Financial Thresholds** (in `ai-agent/config.py`):
   - Anomaly detection sensitivity
   - Budget warning levels
   - Rebalance frequency

2. **Add Custom Categories** (in `data/categories.js`):
   - Modify spending categories
   - Add new budget categories

3. **Customize AI Prompts** (in `ai-agent/autonomous_agent.py`):
   - Change recommendation tone
   - Add specific financial goals
   - Tailor insights to preferences

### Deploy to Production

See the main README.md for production deployment guidance:
- Docker containerization
- Cloud hosting options (Vercel, Heroku, AWS)
- Database optimization
- API rate limiting setup

## Support & Contact

- 📖 See `ai-agent/README.md` for detailed API documentation
- 🐛 Check troubleshooting section for common issues
- 📧 Open GitHub issues for bug reports

---

**Setup Complete!** 🎉

Your AI-powered financial management system is ready to use. Start exploring the dashboard and let the AI help optimize your finances!
