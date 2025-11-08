# Setup Guide - DevInsight AI

> Complete setup instructions for running the application locally

---

## ⚡ Quick Setup (5 Minutes)

For those who want to get started immediately.

### Prerequisites

- **Node.js**: v18 or higher
- **MongoDB**: Local or Atlas connection string
- **API Keys**: Azure OpenAI + GitHub Token

### Rapid Setup

```bash
# 1. Backend Setup
cd server
npm install
cp .env.example .env
# Edit .env with your API keys
npm run start:dev

# 2. Frontend Setup (new terminal)
cd client
npm install
npm run dev
```

**Access:**
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000
- API Docs: http://localhost:5000/api-docs

---

## 📋 Detailed Setup Instructions

### Step 1: Get API Credentials

#### Azure OpenAI (Required for AI Insights)

**What you need:**
- Azure OpenAI API Key
- Azure OpenAI Endpoint URL
- Deployment Name (model deployment ID)

**How to get:**
1. Go to [Azure Portal](https://portal.azure.com)
2. Create an Azure OpenAI resource
3. Navigate to "Keys and Endpoint"
4. Deploy a model (recommended: **gpt-4o-mini**)
5. Note your deployment name from "Model deployments"

**Environment Variables:**
```env
AZURE_OPENAI_API_KEY=<your-key-from-azure-portal>
AZURE_OPENAI_ENDPOINT=https://<your-resource-name>.openai.azure.com
AZURE_DEPLOYMENT_NAME=<your-deployment-name>
```

#### GitHub Personal Access Token (Required for GitHub Metrics)

**What you need:**
- Personal Access Token with public repository access

**How to get:**
1. Go to [GitHub Settings > Tokens](https://github.com/settings/tokens)
2. Click "Generate new token (classic)"
3. Select scope: **public_repo** (read access to public repositories)
4. Copy the token (starts with `ghp_`)

**Environment Variable:**
```env
GITHUB_TOKEN=ghp_<your-token>
```

**Rate Limits:**
- Without token: 60 requests/hour
- With token: 5,000 requests/hour

#### MongoDB (Required for Search History)

**Option A - Local MongoDB:**
```bash
# Install MongoDB locally
brew install mongodb-community  # macOS
# or follow: https://docs.mongodb.com/manual/installation/

# Start MongoDB
brew services start mongodb-community

# Connection string
MONGODB_URI=mongodb://localhost:27017/sprint-metrics
```

**Option B - MongoDB Atlas (Free Cloud):**
1. Create account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create free cluster (M0 tier)
3. Create database user
4. Get connection string
5. Replace `<password>` and `<cluster>` in the string

```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/sprint-metrics
```

---

### Step 2: Backend Setup

```bash
cd server
npm install
```

**Create environment file:**
```bash
cp .env.example .env
```

**Edit `server/.env`:**
```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Azure OpenAI Configuration
AZURE_OPENAI_API_KEY=your_actual_key_here
AZURE_OPENAI_ENDPOINT=https://your-resource.openai.azure.com
AZURE_DEPLOYMENT_NAME=gpt-4o-mini

# GitHub API Configuration
GITHUB_TOKEN=ghp_your_actual_token_here

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/sprint-metrics

# Redis Configuration (Optional - Phase 2)
REDIS_HOST=localhost
REDIS_PORT=6379
```

**Start the backend:**
```bash
npm run start:dev
```

**Verify backend is running:**
```bash
# Should return: "DevInsight AI Backend - Running"
curl http://localhost:5000
```

---

### Step 3: Frontend Setup

Open a **new terminal window:**

```bash
cd client
npm install
```

**Create environment file:**
```bash
cp .env.example .env
```

**Edit `client/.env`:**
```env
VITE_API_BASE_URL=http://localhost:5000
```

**Start the frontend:**
```bash
npm run dev
```

**Access the app:**
Open browser: **http://localhost:5173**

---

## ✅ Testing the Application

### Test 1: GitHub Metrics

1. Navigate to **GitHub** tab
2. Enter repository details:
   - Owner: `facebook`
   - Repo: `react`
3. Click **"Analyze Repository"**
4. You should see:
   - Total PRs
   - Merged PRs
   - Average merge time
   - Total commits
   - Recent searches (MongoDB)

**Try other repos:**
- `microsoft/vscode`
- `vercel/next.js`
- `golang/go`

### Test 2: AI Insights

1. Navigate to **AI Insights** tab
2. Enter a prompt (minimum 10 characters):
   - "What are the key factors affecting our merge time?"
   - "Analyze recent GitHub trends and suggest improvements"
3. Click **"Generate Insight"**
4. AI-generated analysis should appear in 2-5 seconds

### Test 3: Recent Searches (MongoDB)

1. Go to **GitHub** tab
2. Analyze a few repositories
3. Scroll down to see **"Recent Searches"** section
4. Click on any previous search to reload it instantly
5. This proves MongoDB integration is working!

---

## 🔧 Troubleshooting

### Backend won't start

**Port already in use:**
```bash
# Change PORT in server/.env
PORT=5001
```

**MongoDB connection error:**
```bash
# If using local MongoDB, ensure it's running
brew services list  # macOS
brew services start mongodb-community

# OR use MongoDB Atlas connection string
```

**Azure OpenAI 401 error:**
- Verify API key is correct in `server/.env`
- Check endpoint URL format: `https://<resource>.openai.azure.com`
- Ensure deployment name matches Azure portal

### Frontend can't connect to backend

**CORS error:**
- Backend already configured with `cors: true`
- Check backend is running on port 5000

**API base URL mismatch:**
```env
# In client/.env
VITE_API_BASE_URL=http://localhost:5000
```

### GitHub API Rate Limit

**Error 403 - Rate limit exceeded:**
- Without token: 60 requests/hour
- With token: 5,000 requests/hour
- Add `GITHUB_TOKEN` to `server/.env`

---

## 📚 API Documentation

Once backend is running, access **Swagger documentation**:

**http://localhost:5000/api-docs**

Interactive API testing available for:
- `/github/metrics` - Get repository metrics
- `/ai/summary` - Generate AI insights
- `/search-history/recent` - Get recent searches
- `/search-history/stats` - Get search statistics

---

## 🔐 Security Notes

### For Submission (University/Portfolio)

**✅ DO Include:**
- `.env.example` files (safe templates)
- This setup guide
- Clear documentation

**❌ DO NOT Include:**
- `.env` files (real API keys)
- Any actual credentials
- `.env.local` or `.env.*.local` files

Your `.gitignore` already protects these files ✅

### Why This Matters

Including real API keys would:
- Expose Azure billing to abuse
- Violate Azure terms of service
- Show poor security practices
- Risk unauthorized GitHub access

**Providing `.env.example` + setup instructions** demonstrates:
✅ Professional security awareness  
✅ Real-world best practices  
✅ Clear documentation skills  
✅ Understanding of credential management  

---

## 🚀 Next Steps

### For Development

1. **Explore the codebase:**
   - Backend: `server/src/`
   - Frontend: `client/src/`

2. **Read documentation:**
   - `server/README.md` - Backend API details
   - `client/README.md` - Frontend components
   - Main `README.md` - Project overview

3. **Make changes:**
   - Both servers support hot-reload
   - Edit files and see changes instantly

### For Evaluation/Demo

1. **Test all features:**
   - GitHub metrics analysis
   - AI insights generation
   - Recent search history
   - MongoDB integration

2. **Check production features:**
   - Caching (try same repo twice - 2nd is instant)
   - Rate limiting (enforced per IP)
   - Request logging (visible in terminal)
   - Error handling (try invalid repo)

3. **Review architecture:**
   - Swagger docs at `/api-docs`
   - Clean separation of concerns
   - TypeScript everywhere
   - Production-ready patterns

---

## 💡 Additional Resources

**Getting Help:**
- Check `README.md` for project overview
- Review `SUBMISSION_CHECKLIST.md` for deployment
- See inline code comments for details

**External Documentation:**
- [Azure OpenAI Docs](https://learn.microsoft.com/en-us/azure/ai-services/openai/)
- [GitHub API Docs](https://docs.github.com/en/rest)
- [NestJS Documentation](https://docs.nestjs.com)
- [React Documentation](https://react.dev)

**Contact:**
- **Developer:** Deepam Chakrawarty
- **Email:** deepamchakrawarty26@gmail.com
- **Program:** MSc Computer Science, Scaler Neovarsity WOOLF

---

**Setup complete! 🎉 You're ready to explore DevInsight AI!**

