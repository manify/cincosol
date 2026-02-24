# Cincosol Website + Gemini Chatbot

This project now includes a floating chatbot that:
- Uses Gemini API from a backend server (`/api/chat`).
- Reads visible website content.
- Crawls website pages for additional context.
- Detects and parses linked PDF documents, then answers from that content.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create your environment file:

```bash
cp .env.example .env
```

3. Add your Gemini key in `.env`:

```env
GEMINI_API_KEY=your_real_key
```

4. Start frontend + backend together:

```bash
npm run dev
```

- Frontend: [http://localhost:3000](http://localhost:3000)
- Chat API: [http://localhost:4000/api/health](http://localhost:4000/api/health)

## Important Environment Variables

- `GEMINI_API_KEY` (required): Gemini API key.
- `GEMINI_MODEL` (optional): default `gemini-1.5-flash`.
- `CHAT_API_PORT` (optional): backend API port, default `4000`.
- `SITE_URL` (optional): if set, crawler indexes this URL/domain.
- `REACT_APP_SITE_URL` (optional): frontend override for chatbot crawl target.
- `REACT_APP_CHAT_API_URL` (optional): full backend origin for deployed frontend (example: `https://api.yourdomain.com`).
- `MAX_PAGES`, `MAX_PDFS` (optional): crawl limits.

## Scripts

- `npm run dev`: runs backend and frontend together.
- `npm run server`: runs Express API only.
- `npm start`: runs React app only.
- `npm run build`: builds React app.

## Notes

- Keep `GEMINI_API_KEY` only in server-side `.env`.
- The widget is rendered in `src/components/FloatingChatbot.js`.
- The Gemini+crawl API lives in `server.js`.
# cincosol
