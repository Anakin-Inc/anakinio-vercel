# Anakin AI Vercel App

A Next.js application demonstrating Anakin AI's web scraping, AI search, and agentic research capabilities, deployed on Vercel.

## Features

- 🌐 **Web Scraping** - Extract content from any website
- 🔍 **AI-Powered Search** - Get answers with Perplexity AI
- 🤖 **Agentic Search** - Multi-stage research pipeline
- ⚡ **Fast & Scalable** - Deployed on Vercel's edge network
- 🎨 **Modern UI** - Built with Next.js 14 and Tailwind CSS

## Prerequisites

- Node.js 18+ installed
- Anakin API key ([get one here](https://anakin.io))
- Vercel account (free at [vercel.com](https://vercel.com))

## Local Development

### 1. Install Dependencies

```bash
cd vercel-app
npm install
```

### 2. Set Up Environment Variables

Create a `.env.local` file:

```bash
cp .env.example .env.local
```

Edit `.env.local` and add your keys:

```env
ANAKIN_API_KEY=your_anakin_api_key_here
ANAKIN_BASE_URL=https://api.anakin.io
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deploy to Vercel

### Option 1: Deploy via GitHub (Recommended)

1. **Push to GitHub**:
   ```bash
   git add .
   git commit -m "Add Vercel app"
   git push origin main
   ```

2. **Go to Vercel**: https://vercel.com/new

3. **Import Repository**:
   - Click "Import Project"
   - Select your GitHub repository
   - **Important**: Set "Root Directory" to `vercel-app`

4. **Configure Environment Variables**:
   - Add `ANAKIN_API_KEY` with your key
   - Add `ANAKIN_BASE_URL` = `https://api.anakin.io`

5. **Deploy**: Click "Deploy" and wait ~2 minutes

### Option 2: Deploy via CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy from vercel-app directory
cd vercel-app
vercel

# For production
vercel --prod
```

## Project Structure

```
vercel-app/
├── app/
│   ├── api/                    # API routes
│   │   ├── scrape/
│   │   │   └── route.ts       # Web scraping endpoint
│   │   ├── search/
│   │   │   └── route.ts       # AI search endpoint
│   │   └── agentic-search/
│   │       └── route.ts       # Agentic search endpoint
│   ├── layout.tsx             # Root layout
│   ├── page.tsx               # Home page
│   └── globals.css            # Global styles
├── public/                    # Static files
├── package.json              # Dependencies
├── tsconfig.json             # TypeScript config
├── tailwind.config.ts        # Tailwind config
├── vercel.json               # Vercel configuration
└── README.md                 # This file
```

## API Endpoints

### POST /api/scrape

Scrape a website and extract content.

**Request:**
```json
{
  "url": "https://example.com",
  "country": "us",
  "force_fresh": false
}
```

**Response:**
```json
{
  "success": true,
  "operation": "scrapeUrl",
  "request_id": "req_123",
  "url": "https://example.com",
  "status": "completed",
  "html": "...",
  "markdown": "...",
  "generatedJson": {}
}
```

### POST /api/search

Perform AI-powered search.

**Request:**
```json
{
  "query": "What are the latest AI trends?",
  "limit": 5
}
```

**Response:**
```json
{
  "success": true,
  "operation": "search",
  "query": "What are the latest AI trends?",
  "answer": "...",
  "results": [...]
}
```

### POST /api/agentic-search

Run comprehensive agentic research.

**Request:**
```json
{
  "prompt": "Find pricing for top 5 CRM platforms",
  "use_browser": true
}
```

**Response:**
```json
{
  "success": true,
  "operation": "agenticSearch",
  "job_id": "job_789",
  "prompt": "...",
  "perplexity_answer": "...",
  "citations": [...],
  "scraped_data": [...],
  "chatgpt_structured_data": {}
}
```

## Environment Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `ANAKIN_API_KEY` | ✅ | - | Your Anakin API key |
| `ANAKIN_BASE_URL` | ❌ | `https://api.anakin.io` | Anakin API base URL |

## Customization

### Styling

The app uses Tailwind CSS. Customize in `tailwind.config.ts` and `app/globals.css`.

### API Routes

Add new endpoints in `app/api/your-endpoint/route.ts`.

### UI Components

Modify the frontend in `app/page.tsx` or create new pages.

## Troubleshooting

### "ANAKIN_API_KEY not configured"

Make sure you've added your API key in Vercel's environment variables:
1. Go to your project settings on Vercel
2. Navigate to "Environment Variables"
3. Add `ANAKIN_API_KEY`
4. Redeploy

### "Deployment failed"

Check the Vercel deployment logs:
1. Go to your project on Vercel
2. Click "Deployments"
3. Click on the failed deployment
4. Check the build logs

### Local development not working

```bash
# Clean and reinstall
rm -rf node_modules package-lock.json
npm install

# Make sure .env.local exists
cp .env.example .env.local
# Edit .env.local with your keys

# Restart dev server
npm run dev
```

## Support

- **Anakin Docs**: https://anakin.io/docs
- **Vercel Docs**: https://vercel.com/docs
- **Next.js Docs**: https://nextjs.org/docs
- **Email**: anakin@anakininc.com

## License

MIT

---

Built with ❤️ using [Anakin AI](https://anakin.io) and [Vercel](https://vercel.com)
