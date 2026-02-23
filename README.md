# 🤖 AI-Powered Autonomous Financial Management System

An intelligent, self-optimizing financial management platform that uses AI to automatically analyze spending patterns, detect anomalies, generate insights, and make autonomous financial recommendations.

## ✨ Features

### Core Platform
- 💰 **Multi-Account Management** - Manage multiple accounts and credit cards
- 💳 **Transaction Tracking** - Detailed transaction history with categories
- 📊 **Budget Planning** - Create and manage budgets with AI recommendations
- 🌍 **Multi-Currency Support** - Real-time currency conversion
- 🔐 **Secure Authentication** - Clerk OAuth 2.0 integration

### 🤖 AI-Powered Features (NEW!)
- **Intelligent Spending Analysis** - Automatic pattern detection and trend analysis
- **Anomaly Detection** - Identifies unusual spending automatically
- **AI Receipt Scanner** - Extracts transaction data from receipt images
- **Financial Health Scoring** - 0-100 comprehensive financial health assessment
- **Autonomous Recommendations** - Claude AI generates personalized insights
- **Portfolio Analysis** - Real-time stock/crypto tracking with rebalancing suggestions
- **Predictive Insights** - Forecasts spending and financial outcomes
- **Automated Alerts** - Flags critical financial issues requiring attention

### Advanced Analytics
- 📈 **Spending Patterns** - Identify trends across categories
- 🎯 **Budget vs Actual** - Track spending against budgets
- 📊 **Financial Reports** - Daily, weekly, monthly comprehensive reports
- 🔍 **Anomaly Alerts** - Detect unusual spending patterns automatically
- 💡 **AI Insights** - Claude-powered financial recommendations

## 🏗️ Tech Stack

### Frontend
- **Next.js 15** - React framework with server components
- **Tailwind CSS** - Utility-first styling
- **Clerk** - Authentication & user management
- **Prisma** - Type-safe database ORM
- **React Hook Form** - Efficient form handling
- **Recharts** - Data visualization
- **Radix UI** - Headless component library
- **Sonner** - Toast notifications
- **Lucide React** - Icon library

### Backend AI Agent
- **Python 3.9+** - AI backend runtime
- **FastAPI** - Modern async web framework
- **Claude (Anthropic)** - LLM for reasoning & insights
- **Pandas & NumPy** - Data analysis
- **Scikit-learn** - Machine learning algorithms
- **yfinance** - Real-time financial data
- **SQLAlchemy** - ORM for Python

### Infrastructure
- **PostgreSQL** - Primary database (via Supabase)
- **Supabase** - Backend-as-a-Service
- **Inngest** - Job scheduling
- **ArcJet** - Rate limiting & security

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- Python 3.9+
- PostgreSQL (or use Supabase)

### Step 1: Clone & Install

```bash
git clone <repository>
cd financeeee-main

# Run automated setup (Unix/Linux/macOS)
chmod +x setup.sh
./setup.sh

# OR on Windows
setup.bat
```

### Step 2: Configure Environment

Edit `.env` with your credentials:

```env
# Database
DATABASE_URL="postgresql://user:password@host/finance_db"
DIRECT_URL="postgresql://user:password@host/finance_db"

# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard

# AI Services
GEMINI_API_KEY=your_gemini_api_key
ANTHROPIC_API_KEY=your_anthropic_api_key
RESEND_API_KEY=your_resend_key
ARCJET_KEY=your_arcjet_key

# AI Agent Backend
AI_AGENT_URL=http://localhost:8000
```

### Step 3: Run Services

```bash
# Terminal 1: Frontend
npm run dev
# Runs at http://localhost:3000

# Terminal 2: AI Agent
cd ai-agent
source venv/bin/activate  # or venv\Scripts\activate on Windows
python main.py
# Runs at http://localhost:8000

# Terminal 3: Optional - Run demos
cd ai-agent
python cli.py
```

## 📖 Documentation

- **[SETUP_GUIDE.md](./SETUP_GUIDE.md)** - Detailed step-by-step setup instructions
- **[IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md)** - Complete feature overview
- **[ai-agent/README.md](./ai-agent/README.md)** - AI Agent API documentation

## 🎯 API Endpoints

### Insights
- `POST /api/insights/spending-analysis` - Analyze spending patterns
- `POST /api/insights/budget-analysis` - Budget vs actual analysis
- `POST /api/insights/financial-health` - Financial health scoring

### Recommendations
- `POST /api/recommendations/spending-optimization` - Spending suggestions
- `POST /api/recommendations/portfolio-rebalancing` - Portfolio recommendations

### Reports
- `GET /api/reports/summary?period=monthly` - Financial summary reports

### Alerts
- `POST /api/alerts/anomalies` - Detect financial anomalies

### Health
- `GET /health` - API health check

## 💡 Key Capabilities

### Spending Analysis
Automatically detects:
- Spending trends (UP, DOWN, STABLE)
- Category-based patterns
- Monthly forecasts
- Anomalies and outliers
- Budget performance vs targets

### Financial Health Score
Evaluates:
- Savings rate (0-25 pts)
- Debt ratio (0-25 pts)
- Emergency fund adequacy (0-25 pts)
- Income stability (0-25 pts)
- Overall financial wellness (0-100)

### AI Recommendations
Uses Claude AI to provide:
- Spending optimization tips
- Budget adjustments
- Risk assessments
- Portfolio rebalancing suggestions
- Personalized action items

### Real-Time Data
Tracks:
- Stock prices and changes
- Cryptocurrency movements
- Forex exchange rates
- Market indices (S&P 500, NASDAQ, DJI)
- Portfolio performance with weights

## 🔐 Security

- ✅ Clerk OAuth 2.0 authentication
- ✅ API route protection with auth middleware
- ✅ CORS configured for localhost development
- ✅ Environment variable protection
- ✅ Input validation on all endpoints
- ✅ Rate limiting with ArcJet
- ✅ Secure session management
- ✅ Server-side user verification

## 📊 Database Schema

The system uses PostgreSQL with the following main entities:

- **Users** - User accounts with Clerk integration
- **Accounts** - Financial accounts (checking, savings, investment)
- **Transactions** - Financial transactions with categories
- **Budgets** - Budget tracking by category
- **Analytics** - AI-generated insights and recommendations

See [prisma/schema.prisma](./prisma/schema.prisma) for full schema.

## 🛠️ Development

### Project Structure

```
financeeee-main/
├── app/                    # Next.js app directory
│   ├── (auth)/            # Authentication routes
│   ├── (main)/            # Main app routes
│   ├── api/               # API routes
│   └── layout.js          # Root layout
├── ai-agent/              # Python AI Backend
│   ├── main.py            # FastAPI application
│   ├── config.py          # Configuration
│   ├── financial_analyzer.py # Analysis engine
│   ├── autonomous_agent.py   # AI Agent
│   ├── market_data.py     # Market data fetching
│   └── requirements.txt    # Python dependencies
├── actions/               # Server actions
├── components/            # React components
├── lib/                   # Utilities and helpers
├── prisma/               # Database schema
└── public/               # Static files
```

### Development Commands

```bash
# Frontend
npm run dev          # Start development server
npm run build        # Build for production
npm run lint         # Run ESLint
npm run format       # Format code with Prettier

# AI Agent (from ai-agent/ directory)
python main.py       # Start API server
python cli.py        # Run demo
python -m pytest     # Run tests
```

## 🚢 Production Deployment

### Frontend Deployment
- **Vercel** (Recommended) - Deploy Next.js automatically
- **Netlify** - Alternative free hosting
- **AWS Amplify** - Enterprise option

### AI Agent Deployment
- **Heroku** - Simple deployment platform
- **AWS Lambda** - Serverless option
- **Google Cloud Run** - Container-based
- **DigitalOcean** - VPS option

### Database
- **Supabase** (Recommended) - Managed PostgreSQL
- **Amazon RDS** - AWS managed database
- **Google Cloud SQL** - GCP option

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support & Troubleshooting

### Common Issues

**Receipt Scanner Not Working**
- ✅ Fixed! Verify `GEMINI_API_KEY` is set in .env
- Check image is under 5MB
- Ensure image is a clear, well-lit receipt

**AI Agent Connection Error**
- Verify port 8000 is available
- Check `AI_AGENT_URL` in .env is `http://localhost:8000`
- Ensure Python server is running: `python ai-agent/main.py`

**"User not found" Error**
- ✅ Fixed! User is now created automatically on first login
- Check database connection: `DATABASE_URL` in .env
- Run migrations: `npx prisma db push`

**Database Connection Failed**
- Verify `DATABASE_URL` and `DIRECT_URL` are correct
- Check internet connection to Supabase
- Ensure Supabase project exists and is active

See [SETUP_GUIDE.md](./SETUP_GUIDE.md#troubleshooting) for more details.

## 🎓 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma ORM](https://www.prisma.io/docs)
- [Clerk Authentication](https://clerk.com/docs)
- [FastAPI Tutorial](https://fastapi.tiangolo.com)
- [Claude API Documentation](https://docs.anthropic.com)
- [Supabase Guide](https://supabase.com/docs)
- [Pandas Documentation](https://pandas.pydata.org/docs)
- [yfinance Guide](https://github.com/ranaroussi/yfinance)

## 🎯 Roadmap

- [ ] Mobile app (React Native)
- [ ] Real banking integration (Plaid)
- [ ] Advanced portfolio management
- [ ] Machine learning predictions
- [ ] Scheduled notifications
- [ ] Dark mode theme
- [ ] Multi-language support
- [ ] Admin dashboard
- [ ] Export reports to PDF
- [ ] Recurring transaction templates

## 📞 Contact

For questions, issues, or suggestions:
- Open a GitHub issue
- Check the documentation
- Review the setup guide
- See IMPLEMENTATION_SUMMARY.md for architecture details

---

**Built with ❤️ by the Finance AI Team**

*Transforming Personal Finance with AI*

### What's New (Latest Updates)
- 🤖 **AI Agent Backend** - Full Python FastAPI server with 11 endpoints
- 🧠 **Claude Integration** - LLM-powered insights and recommendations
- 📊 **Financial Analysis** - Spending patterns, anomaly detection, health scoring
- 📈 **Market Data** - Real-time stock, crypto, and market tracking
- ✅ **Receipt Scanner Fixed** - Improved error handling and JSON parsing
- ✅ **User Auth Fixed** - Automatic user creation on first login
- 🔧 **Setup Automation** - Bash and Batch scripts for easy setup
- 📚 **Comprehensive Docs** - 1000+ lines of documentation and guides
