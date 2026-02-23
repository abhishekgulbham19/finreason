# FinReason - Advanced Financial Management Platform

## 🚀 Project Overview

**FinReason** is an AI-powered financial management platform built by **Team_13249**, designed to help users manage their finances efficiently with smart budgeting, transaction tracking, and data-driven financial insights.

---

## 🎯 Key Features

### 1. **Smart Budget Planning & AI Recommendations** ✅
- **AI-Powered Budget Recommendations**: Uses Google Gemini AI to analyze 3-6 months of spending patterns
- **Category-wise Budget Breakdown**: Get suggested budgets by expense category (groceries, food, transport, etc.)
- **Next Month Spending Forecast**: Predict spending for upcoming months based on historical trends
- **Savings Opportunities**: Get personalized tips to save money
- **Budget Alerts**: Real-time alerts for overspending categories
- **Monthly Trend Analysis**: Visual 6-month spending trends

**Access**: http://localhost:3000/budget-plan

---

### 2. **Bulk CSV Transaction Import** ✅
- **Smart Column Mapping**: Auto-detects and maps CSV columns (case-insensitive)
- **Flexible Format Support**: Works with any CSV column order
- **Row Selection**: Choose which transactions to import before confirming
- **Multi-Account Support**: Import to any of your accounts
- **Validation & Error Handling**: Validates all data before import
- **Batch Import**: Import 100+ transactions at once

**Column Requirements:**
- **Required**: `amount`, `date`, `description`
- **Optional**: `category`, `accountId`, `type`

**Example CSV Format:**
```
Amount,Date,Description,Category
1250.50,2024-12-15,Office Supplies,shopping
450.00,2024-12-14,Grocery Store,groceries
125.75,2024-12-13,Uber Ride,transportation
```

**Access**: http://localhost:3000/import

---

### 3. **Intelligent Transaction Management** ✅
- Auto-categorization of transactions based on merchant name
- Receipt scanning with OCR (tesseract.js + sharp preprocessing)
- Recurring transaction support (Daily/Weekly/Monthly/Yearly)
- Transaction editing and deletion with balance updates
- Real-time account balance tracking

---

### 4. **Advanced Analytics & Insights** ✅
- **Spending by Category**: Pie/bar charts showing expense distribution
- **Monthly Trends**: Visual tracking of spending patterns over time
- **Budget Status**: Real-time budget usage percentage
- **Income vs Expense**: Track both revenue and spending
- **Financial Reports**: Generate monthly/quarterly financial insights

---

### 5. **Multi-Account & Multi-Currency Support** ✅
- Create multiple accounts (Savings, Current, etc.)
- Default account management
- Track separate balances for each account
- Account-wise transaction filtering

---

### 6. **Secure & User-Centric** ✅
- Clerk authentication for secure login
- User-specific data isolation
- Rate limiting with ArcJet
- Email notifications for budgets & insights
- Privacy-first design

---

## 🏗️ Technical Architecture

### Frontend Stack
- **Framework**: Next.js 15 (React 19 RC)
- **Styling**: Tailwind CSS + shadcn/ui components
- **State**: React hooks + server actions
- **CSV Parsing**: PapaParse
- **OCR**: Tesseract.js
- **Image Processing**: Sharp

### Backend Stack
- **Runtime**: Node.js
- **API**: Next.js API routes
- **Database**: PostgreSQL + Prisma ORM
- **Authentication**: Clerk
- **AI**: Google Gemini 1.5 Flash
- **Email**: Resend

### Key APIs

#### Budget Recommendations
```bash
POST /api/budget-recommendation
Body: { budgetLimit: 5000, lookbackMonths: 3 }
Response: {
  spendingByCategory: {},
  recommendation: {
    categoryBudgets: {},
    message: "...",
    savings_opportunity: 500,
    spending_tips: [],
    alerts: []
  }
}
```

#### Bulk Transaction Import
```bash
POST /api/transactions/bulk-create
Body: {
  transactions: [
    { amount: 100, date: "2024-12-15", description: "...", accountId, type, category }
  ]
}
Response: { success: true, count: 10, errors: [] }
```

#### Dashboard Data
```bash
GET /api/dashboard
Response: {
  accounts: [{ id, name, type, balance, createdAt }]
}
```

---

## 📁 Project Structure

```
finreason/
├── app/
│   ├── api/
│   │   ├── budget-recommendation/route.js      # AI budget recommendations
│   │   ├── transactions/bulk-create/route.js   # Bulk import API
│   │   ├── dashboard/route.js                  # Get user data
│   │   └── scan/route.js                       # OCR endpoint (fallback)
│   ├── (main)/
│   │   ├── budget-plan/page.jsx                # Budget planning page
│   │   ├── import/page.jsx                     # CSV importer UI
│   │   ├── dashboard/page.jsx                  # Main dashboard
│   │   ├── transaction/create/page.jsx         # Add transaction
│   │   └── account/[id]/page.jsx               # Account details
│   ├── scan/page.jsx                           # Receipt scanner page
│   └── page.js                                 # Landing page
├── actions/
│   ├── budget.js                               # Budget server actions
│   ├── transaction.js                          # Transaction server actions
│   └── dashboard.js                            # Dashboard server actions
├── components/
│   ├── header.jsx                              # Navigation header
│   ├── hero.jsx                                # Landing hero
│   └── ui/                                     # shadcn/ui components
├── prisma/
│   └── schema.prisma                           # Database schema
├── data/
│   └── landing.js                              # Landing page data
└── lib/
    ├── prisma.js                               # Prisma client
    ├── utils.js                                # Utility functions
    └── checkUser.js                            # User validation
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL database
- Google Gemini API key
- Clerk account

### Environment Setup
```bash
# 1. Clone and install
git clone <repo>
cd finreason
npm install --legacy-peer-deps

# 2. Create .env file
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=<key>
CLERK_SECRET_KEY=<key>
DATABASE_URL=postgresql://...
GEMINI_API_KEY=<key>
ARCJET_KEY=<key>
RESEND_API_KEY=<key> (optional)

# 3. Setup database
npx prisma migrate dev

# 4. Run dev server
npm run dev
```

### Access Points
- **Landing**: http://localhost:3000
- **Dashboard**: http://localhost:3000/dashboard
- **Budget Plan**: http://localhost:3000/budget-plan
- **CSV Import**: http://localhost:3000/import
- **Receipt Scan**: http://localhost:3000/scan
- **Add Transaction**: http://localhost:3000/transaction/create

---

## 🎨 UI/UX Highlights

### Budget Planning Page
- **Visual Budget Progress**: Real-time budget usage bars
- **Category Breakdown**: Icon-based category spending display
- **AI Recommendations Card**: Personalized budget suggestions
- **Savings Calculator**: Shows monthly savings opportunity
- **Spending Tips**: Actionable financial advice
- **6-Month Trend Chart**: Visual spending history

### CSV Importer
- **4-Step Wizard**: Upload → Map → Select → Confirm
- **Auto Column Detection**: Fuzzy matching for flexible CSV formats
- **Row Preview**: See sample data before import
- **Bulk Selection**: Select/deselect all rows at once
- **Validation Feedback**: Error messages for invalid rows

### Transaction Dashboard
- **Quick Stats**: Income, expenses, balance overview
- **Category Distribution**: Pie chart of spending categories
- **Monthly Timeline**: Transaction history with filters

---

## 🔐 Security Features

- **Authentication**: Clerk-based secure authentication
- **Authorization**: User-specific data isolation with Prisma
- **Rate Limiting**: ArcJet protection against abuse
- **Input Validation**: Zod schema validation
- **SQL Injection Protection**: Prisma parameterized queries
- **HTTPS Ready**: Production-ready deployment configs

---

## 📊 Database Schema

### User
- id, clerkUserId, email, name, imageUrl
- Relations: transactions, accounts, budgets

### Account
- id, name, type, balance, userId
- Relations: user, transactions

### Transaction
- id, type, amount, description, date, category
- isRecurring, recurringInterval, nextRecurringDate
- Relations: user, account

### Budget
- id, amount, userId
- Relations: user

---

## 🚀 Advanced Features Coming Soon

- [ ] Social spending comparison (anonymized)
- [ ] Bill splitting calculator
- [ ] Tax report generation
- [ ] Investment tracking
- [ ] Cryptocurrency portfolio
- [ ] Bill reminders & auto-payments
- [ ] Mobile app (React Native)

---

## 🤝 Contributing

Built with ❤️ by **Team_13249**

Project: **FinReason** - Make Finance Reasonable

---

## 📄 License

MIT License - See LICENSE file for details

---

## 📞 Support

For issues or questions, please open a GitHub issue or contact the development team.

**Happy Budgeting! 💰**
