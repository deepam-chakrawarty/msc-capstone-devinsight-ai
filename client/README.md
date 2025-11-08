# DevInsight AI - Frontend

A modern React + TypeScript frontend for DevInsight AI, providing intelligent engineering insights through GitHub analytics and AI-powered summaries.

## 🚀 Features

- **GitHub Repository Analytics**: Visualize PR metrics, merge times, and commit activity
- **AI-Powered Insights**: Generate intelligent summaries using Azure OpenAI
- **Modern UI**: Clean, responsive design built with Tailwind CSS
- **Real-time Data**: Live metrics fetching with React Query
- **Type-Safe**: Full TypeScript coverage for reliability

## 📋 Prerequisites

- Node.js (v18 or higher)
- Backend API running on `http://localhost:5000` (see `../server/README.md`)

## 🛠️ Installation

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env
```

## ⚙️ Configuration

Create a `.env` file in the client directory:

```env
VITE_API_URL=http://localhost:5000
```

## 🏃 Running the Application

```bash
# Development mode with hot-reload
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The application will start on `http://localhost:5173`

## 📂 Project Structure

```
client/
├── src/
│   ├── components/          # React components
│   │   ├── Layout.tsx      # Main layout with navigation
│   │   ├── HomePage.tsx    # Landing page
│   │   ├── GitHubMetrics.tsx  # GitHub analytics dashboard
│   │   └── AIInsights.tsx  # AI insights generator
│   ├── lib/                # Utilities
│   │   └── api.ts          # API client
│   ├── types/              # TypeScript types
│   │   └── api.ts          # API response types
│   ├── App.tsx             # Main app component with routing
│   ├── main.tsx            # Application entry point
│   └── index.css           # Global styles (Tailwind)
├── .env.example            # Environment variables template
└── README.md               # This file
```

## 🎨 Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **TanStack Query** - Data fetching and caching
- **Tailwind CSS** - Utility-first styling
- **Lucide React** - Modern icon library
- **Recharts** - Data visualization

## 🔌 API Integration

The frontend connects to the backend API for two main features:

### 1. GitHub Metrics
```typescript
GET /github/metrics?owner={owner}&repo={repo}
```

### 2. AI Insights
```typescript
POST /ai/summary
Body: { "prompt": "your prompt here" }
```

All API calls are handled through the `apiClient` in `src/lib/api.ts`.

## 🎯 Key Components

### HomePage
- Landing page with feature highlights
- Call-to-action buttons
- Technology stack showcase

### GitHubMetrics
- Repository search form
- Metrics visualization (PRs, commits, merge time)
- Real-time data fetching
- Error handling

### AIInsights
- Prompt input form
- Example prompts for quick start
- AI-generated insight display
- Copy to clipboard functionality

### Layout
- Persistent navigation bar
- Responsive design
- Footer with project info

## 🧪 Development

```bash
# Run development server
npm run dev

# Type checking
npm run tsc

# Lint code
npm run lint

# Build for production
npm run build
```

## 📱 Responsive Design

The application is fully responsive and works on:
- 📱 Mobile devices (320px+)
- 📱 Tablets (768px+)
- 💻 Desktop (1024px+)
- 🖥️ Large screens (1280px+)

## 🎓 Capstone Project Features

This frontend demonstrates:

1. **Modern Web Development**
   - React 18 with functional components and hooks
   - TypeScript for type safety
   - Vite for fast development

2. **Best Practices**
   - Component-based architecture
   - Separation of concerns
   - API client abstraction
   - Error handling
   - Loading states

3. **User Experience**
   - Intuitive navigation
   - Responsive design
   - Real-time feedback
   - Example data and prompts
   - Accessibility considerations

4. **Integration**
   - RESTful API consumption
   - Data caching and optimization
   - Environment-based configuration

## 🔄 Workflow

1. **Start Backend**: Ensure backend is running on port 5000
2. **Start Frontend**: Run `npm run dev`
3. **Navigate**: Use the navigation bar to switch between features
4. **Analyze**: Enter GitHub repository details to view metrics
5. **Generate**: Create AI insights with custom prompts

## 🚀 Deployment

For production deployment:

```bash
# Build the application
npm run build

# The dist/ folder contains the production build
# Deploy to any static hosting service:
# - Vercel
# - Netlify
# - GitHub Pages
# - Azure Static Web Apps
```

### Environment Variables for Production

Update `.env` for production:
```env
VITE_API_URL=https://your-backend-api.com
```

## 📊 Performance

- ⚡ Fast page loads with Vite
- 🔄 Optimized re-renders with React Query
- 📦 Code splitting with React Router
- 🎨 Tailwind CSS for minimal bundle size

## 🐛 Troubleshooting

### Backend Connection Issues
- Ensure backend is running on port 5000
- Check `.env` file configuration
- Verify CORS is enabled on backend

### Build Errors
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

### Type Errors
```bash
# Check TypeScript errors
npm run tsc
```

## 📚 Additional Resources

- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [TanStack Query](https://tanstack.com/query/latest)
- [Backend API Docs](http://localhost:5000/api-docs)

## 🤝 Development Notes

### For Capstone Reviewers

This frontend demonstrates:
- ✅ Clean, maintainable code structure
- ✅ TypeScript for type safety
- ✅ Modern React patterns (hooks, composition)
- ✅ Responsive, accessible UI
- ✅ API integration with error handling
- ✅ Professional user experience

### Future Enhancements (Phase 2)
- User authentication
- Data persistence and history
- Real-time updates with WebSockets
- Advanced data visualizations
- Jira integration
- Team collaboration features

---

**Built with ❤️ for Capstone Project 2025**
