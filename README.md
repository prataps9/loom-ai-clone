# RecordAI

A Loom-style AI screen-recording website built with Next.js, Tailwind CSS, and browser recording APIs.

## Features

- Modern landing page with dark UI
- Screen, camera, and microphone recorder UI
- Real browser screen recording with download support
- AI title, summary, chapters, and transcription UI
- Embeddable floating recorder widget
- Privacy-first recording controls and consent notice
- English and Hindi localization
- Vercel-ready Next.js App Router project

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

1. Push this repository to GitHub.
2. Open https://vercel.com/new
3. Import the repository.
4. Deploy with the default Next.js settings.

## Important

Screen recording uses the browser permission prompt. The website does not secretly access a user’s screen; recording starts only after the user explicitly selects a screen, window, or tab and grants permission.
