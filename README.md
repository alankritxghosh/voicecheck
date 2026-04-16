# VoiceCheck: Brand Voice Consistency Scorer

VoiceCheck is an AI-powered tool that helps content teams, brand managers, and agencies maintain a consistent brand voice across all their content. It builds a unique "voice fingerprint" from your best writing and then scores new content against it, providing actionable, line-level annotations.

## Features

- **Voice Fingerprinting:** Build a stylistic DNA profile of your brand from 3–15 samples.
- **Consistency Scoring:** Get a 0–100 score for any new piece of content.
- **Dimensional Breakdown:** See how your content performs across 8 key voice dimensions (Tone, Rhythm, Vocabulary, etc.).
- **Line-Level Annotations:** Exactly where and why your voice drifts, highlighted directly on your text.
- **Stateless & Private:** Your data is stored locally in your browser. No accounts needed.

## Quick Start (Self-Hosting in 15 Minutes)

### Prerequisites

- Node.js 20+ and npm
- A Google Gemini API Key ([Get one here](https://aistudio.google.com/app/apikey))

### 1. Clone and Install

```bash
git clone https://github.com/your-repo/voicecheck.git
cd voicecheck
npm install
```

### 2. Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
# Required: Your Google Gemini API Key
GEMINI_API_KEY=your_api_key_here

# Optional: Feature Flags & Limits
NEXT_PUBLIC_MAX_SAMPLES=15
NEXT_PUBLIC_MAX_CONTENT_WORDS=5000
```

### 3. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

| Variable | Description | Required |
|---|---|---|
| `GEMINI_API_KEY` | Your Google Gemini API Key (Gemini 1.5 Pro). | Yes |
| `NEXT_PUBLIC_MAX_SAMPLES` | Max number of samples allowed for fingerprinting (default: 15). | No |
| `NEXT_PUBLIC_MAX_CONTENT_WORDS` | Max word count for content being scored (default: 5000). | No |

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **AI:** Google Gemini 1.5 Pro
- **Styling:** Tailwind CSS v4
- **Components:** shadcn/ui
- **State:** Zustand + LocalStorage
- **Validation:** Zod

## Development & Testing

### Unit Tests
```bash
npm test
```

### End-to-End Tests (Playwright)
```bash
npm run test:e2e
```

## License

MIT
