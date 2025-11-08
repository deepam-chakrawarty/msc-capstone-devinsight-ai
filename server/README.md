# DevInsight AI - Backend Server

A NestJS backend API for analyzing GitHub repository metrics and generating AI-powered insights using Azure OpenAI.

## 🚀 Features

- **GitHub Metrics Analysis**: Fetch repository statistics including PRs, commits, and merge times
- **AI-Powered Insights**: Generate intelligent insights using Azure OpenAI
- **Input Validation**: Robust DTO validation using class-validator
- **Error Handling**: Centralized exception handling with detailed error responses
- **API Documentation**: Interactive Swagger UI for testing and documentation
- **Environment Validation**: Fail-fast validation of required configuration
- **Structured Logging**: Module-based logging for better debugging

## 📋 Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or cloud instance)
- Azure OpenAI account and API key
- GitHub Personal Access Token

## 🛠️ Installation

```bash
npm install
```

## ⚙️ Configuration

Create a `.env` file in the server directory with the following variables:

```env
# Azure OpenAI Configuration
AZURE_OPENAI_API_KEY=your-azure-openai-api-key
AZURE_OPENAI_ENDPOINT=https://your-resource.openai.azure.com
AZURE_DEPLOYMENT_NAME=gpt-4o-mini

# GitHub Configuration
GITHUB_TOKEN=your-github-personal-access-token

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/sprint-metrics

# Server Configuration
PORT=5000
```

### Getting API Keys

1. **Azure OpenAI**: https://portal.azure.com/
2. **GitHub Token**: https://github.com/settings/tokens (needs `repo` scope)

## 🏃 Running the Application

```bash
# Development mode with hot-reload
npm run start:dev

# Production mode
npm run start:prod

# Debug mode
npm run start:debug
```

The server will start on `http://localhost:5000`

## 📚 API Documentation

Once the server is running, visit:

**Swagger UI:** http://localhost:5000/api-docs

Interactive documentation with all endpoints, request/response schemas, and the ability to test APIs directly.

## 🔌 API Endpoints

### GitHub Metrics

```http
GET /github/metrics?owner={owner}&repo={repo}
```

Fetches repository metrics including PRs, commits, and merge times.

**Example:**

```bash
curl "http://localhost:5000/github/metrics?owner=facebook&repo=react"
```

### AI Insights

```http
POST /ai/summary
Content-Type: application/json

{
  "prompt": "Your analysis prompt here"
}
```

Generates AI insights based on the provided prompt.

**Example:**

```bash
curl -X POST "http://localhost:5000/ai/summary" \
  -H "Content-Type: application/json" \
  -d '{"prompt":"Analyze repository performance and suggest improvements"}'
```

## 🏗️ Project Structure

```
server/
├── src/
│   ├── ai/                    # AI module
│   │   ├── dto/              # Data Transfer Objects
│   │   ├── ai.controller.ts  # HTTP endpoints
│   │   ├── ai.service.ts     # Business logic
│   │   └── ai.module.ts      # Module definition
│   ├── github/               # GitHub module
│   │   ├── dto/
│   │   ├── github.controller.ts
│   │   ├── github.service.ts
│   │   └── github.module.ts
│   ├── common/               # Shared code
│   │   └── filters/          # Exception filters
│   ├── config/               # Configuration
│   │   └── env.validation.ts # Environment validation
│   ├── app.module.ts         # Root module
│   └── main.ts               # Application entry point
├── test/                      # E2E tests
└── IMPROVEMENTS.md           # Detailed improvements log
```

## 🧪 Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## 🔧 Code Quality

```bash
# Lint code
npm run lint

# Format code
npm run format
```

## 📦 Building for Production

```bash
npm run build
```

Built files will be in the `dist/` directory.

## 🐳 Docker (Optional)

```bash
# Build image
docker build -t devinsight-api .

# Run container
docker run -p 5000:5000 --env-file .env devinsight-api
```

## 🌐 CORS Configuration

CORS is enabled for all origins by default (development). For production, update `src/main.ts`:

```typescript
app.enableCors({
  origin: ['https://yourdomain.com'],
  credentials: true,
});
```

## 📝 Error Handling

All API errors follow a consistent format:

```json
{
  "statusCode": 400,
  "timestamp": "2025-11-04T16:30:00.000Z",
  "path": "/ai/summary",
  "method": "POST",
  "message": "Prompt must be at least 10 characters long",
  "errors": [...]  // Additional validation errors if applicable
}
```

## 🔐 Security Best Practices

- ✅ Environment variables validated on startup
- ✅ Input validation on all endpoints
- ✅ No sensitive data in error responses
- ✅ Stack traces hidden in production
- ⚠️ Add rate limiting for production
- ⚠️ Implement authentication for sensitive endpoints

## 📊 Monitoring & Logging

The application uses NestJS built-in Logger with module-specific contexts:

```
[Nest] 12345  - 11/04/2025, 4:55:30 PM     LOG [AiService] Generating insight...
[Nest] 12345  - 11/04/2025, 4:55:32 PM   ERROR [AllExceptionsFilter] Error details...
```

## 🚀 Next Steps

See [IMPROVEMENTS.md](./IMPROVEMENTS.md) for:

- Detailed architecture improvements
- Frontend integration guide
- Production readiness checklist
- Additional recommendations

## 📖 Additional Resources

- [NestJS Documentation](https://docs.nestjs.com/)
- [Azure OpenAI Service](https://azure.microsoft.com/en-us/products/ai-services/openai-service)
- [GitHub REST API](https://docs.github.com/en/rest)
- [class-validator](https://github.com/typestack/class-validator)

## 📄 License

UNLICENSED - Private Project

## 🤝 Contributing

1. Maintain NestJS architecture patterns
2. Add tests for new features
3. Update Swagger documentation
4. Run linter before committing

## 💬 Support

For issues or questions, check the API documentation at `/api-docs` or review the code comments.

---

Built with [NestJS](https://nestjs.com/) 🐱
