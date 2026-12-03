# RecordAI — Loom-style AI Screen Recorder

RecordAI is a complete client-side, Loom-inspired screen-recording web application built with Next.js, React, TypeScript, and Tailwind CSS.

## Features

- Loom-style marketing website
- Browser screen, tab, and window recording
- Optional camera bubble preview
- Microphone permission support
- Recording preview and WebM download
- Local video library with folders, search, and metadata
- Dashboard with recording stats
- Share page with comments, views, copy link, and AI panel
- Video editor UI with trim timeline and details
- Login and signup UI using local browser storage
- Settings page with privacy and localization controls
- English and Hindi localization
- Embeddable floating recorder widget
- Privacy-first recording flow

## Pages

| Route | Purpose |
|---|---|
| `/` | Marketing landing page |
| `/recorder` | Create a new screen recording |
| `/dashboard` | User dashboard and recent recordings |
| `/library` | Video library, folders, and search |
| `/share/[id]` | Public-style video share page |
| `/editor` | Recording details and trim timeline |
| `/login` | Sign in UI |
| `/signup` | Create account UI |
| `/settings` | Profile, language, and privacy settings |
| `/widget` | Website widget installation |

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build

```bash
npm run build
npm start
```

## Deploy to Vercel

1. Open https://vercel.com/new
2. Import `prataps9/loom-ai-clone`
3. Use the default Next.js settings
4. Deploy

## Privacy

RecordAI never secretly accesses a user’s screen, camera, or microphone. Browser permission is required before recording begins. Users choose exactly which screen, window, or browser tab to share.

## Notes

- Recordings are stored in the browser for the current session using object URLs.
- Video metadata, folders, comments, and account preferences are stored in `localStorage`.
- Connect an AI provider later to enable real automatic titles, summaries, chapters, and transcription.
