# Mystic Assistant API

Mystic Assistant API is the backend service behind **Mystic**, my personal AI assistant.  
It currently powers the interactive assistant on my portfolio site, where visitors can:

- Learn about me, my background, and my current work
- Ask questions about my experience, projects, and interests
- Get quick access to my contact info and social links

In the future, Mystic is designed to expand beyond just my portfolio as a flexible AI guide, companion, and knowledge assistant.

---

## 🚀 Features

- **Express.js API** (Node.js 18+)
- **OpenAI-powered chat** (supports any OpenAI-compatible model provider)
- **CORS-aware** (safe to call from frontends)
- **Middleware** for security and logging (`helmet`, `morgan`)
- **Input validation** with `zod`
- **Configurable via `.env`** (API keys, allowed origins, etc.)
- **Future-proof**: can expand into richer Q&A memory, analytics, and integrations
