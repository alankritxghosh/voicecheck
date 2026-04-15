# Brand Voice Consistency Scorer
## Complete Product Deliverables

**Product Codename:** VoiceCheck  
**Version:** 1.0.0  
**Author:** Product Management  
**Date:** April 15, 2026  
**Status:** Pre-Engineering Handoff  
**License:** MIT (Open Source)

---

> This document is the single source of truth for engineering, design, and QA. Every decision herein has been deliberate. Do not deviate without a written RFC reviewed by the PM. When in doubt, build less and build it right.

---

# Table of Contents

1. [Product Requirement Document (PRD)](#1-product-requirement-document)
2. [Product Design Document (PDD)](#2-product-design-document)
3. [Tech Stack](#3-tech-stack)
4. [QA Testing Plan](#4-qa-testing-plan)
5. [Product Workflow](#5-product-workflow)
6. [KPIs and Success Metrics](#6-kpis-and-success-metrics)

---

# 1. Product Requirement Document

## 1.1 Executive Summary

Brand voice audits from agencies cost $30,000–$80,000 and take 6–8 weeks. The output is a PDF that nobody reads after the kickoff meeting. Companies producing content across social, email, ads, and blogs — often simultaneously with freelancers, agencies, and in-house writers — have zero automated, real-time way to know if their content sounds like one brand.

**VoiceCheck** is a self-serve, AI-powered Brand Voice Consistency Scorer. A user pastes 10 pieces of content they consider "on-brand." The system builds a voice fingerprint using Gemini. Then any new piece of content is scored 0–100 against that fingerprint, with line-level annotations showing exactly where and why the voice breaks.

This is a tool for content teams, brand managers, and agencies. It replaces a $30k audit with a $0 open-source tool, or a future $49/month SaaS.

---

## 1.2 Problem Statement

### Who has this problem

| Persona | Pain |
|---|---|
| **Brand Manager at a Series B startup** | 3 agencies and 5 freelancers all writing copy. The brand sounds like 6 different companies. |
| **Content Director at an enterprise** | 400 pieces of content per quarter. No scalable way to QA voice consistency before publish. |
| **Boutique agency** | Hired to maintain brand voice across a portfolio of clients. Manual review is the only tool. |
| **Founder writing solo** | Doesn't know if their writing is consistent. No benchmark to check against. |

### Why existing solutions fail

- **Brand guidelines PDFs:** Aspirational, not measurable. Writers read them once.
- **Agency voice audits:** $30–80k, 6–8 weeks, backward-looking, and never self-service.
- **Grammarly / writing tools:** Check grammar and style, not brand identity. Cannot be fingerprinted per brand.
- **Human editors:** Expensive, slow, doesn't scale, inconsistent across editors.

---

## 1.3 Goals

### Primary Goal
Enable any content creator or brand manager to define their brand voice in under 10 minutes and score any piece of content against it in under 30 seconds.

### Secondary Goals
- Make the scoring actionable (line-level, not just a number).
- Make the fingerprint portable (exportable JSON so teams can share it).
- Be opinionated about what makes voice consistent — don't just return vibes.

### Non-Goals (v1.0)
- We are **not** building a writing assistant or co-pilot. This is a scorer, not a generator.
- We are **not** building multi-user team accounts or role-based access in v1.
- We are **not** building real-time streaming analysis. Batch is fine.
- We are **not** supporting non-English content in v1.
- We are **not** building an API for programmatic access in v1 (that is v2).

---

## 1.4 User Stories

### Core Flow — Must Ship

| ID | As a... | I want to... | So that... | Priority |
|---|---|---|---|---|
| US-01 | Brand Manager | Paste 10 pieces of on-brand content | The system learns my brand voice | P0 |
| US-02 | Brand Manager | Name and save my voice fingerprint | I can reuse it across sessions | P0 |
| US-03 | Content Writer | Paste a new piece of content | I get a 0–100 consistency score | P0 |
| US-04 | Content Writer | See line-level annotations | I know exactly where my voice broke | P0 |
| US-05 | Brand Manager | Export my voice fingerprint as JSON | I can share it with my team | P1 |
| US-06 | Content Writer | Re-score revised content | I can iterate until the score is acceptable | P1 |
| US-07 | User | See what dimensions my score breaks down by | I understand *why* the score is what it is |P1 |

### Secondary — Ship if Time Allows

| ID | Story | Priority |
|---|---|---|
| US-08 | View history of all scored pieces against a fingerprint | P2 |
| US-09 | Import fingerprint JSON another team member exported | P2 |
| US-10 | Score multiple pieces in batch (CSV upload) | P2 |

---

## 1.5 Functional Requirements

### FR-01: Voice Fingerprint Builder
- User must be able to paste a minimum of **3 samples** and maximum of **15 samples**.
- Recommended number is 10. Show a UI indicator nudging toward 10.
- Each sample must be at least **100 words** and no more than **5,000 words**.
- The system must extract the following voice dimensions from the corpus:

| Dimension | Description |
|---|---|
| **Tone Signature** | Formal / Conversational / Technical / Playful — as a distribution, not a binary |
| **Sentence Rhythm** | Short/medium/long sentence distribution; avg sentence length |
| **Vocabulary Tier** | Flesch-Kincaid grade level; frequency of Latinate vs. Anglo-Saxon words |
| **Emotional Register** | Dominant emotional range: Aspirational, Informative, Urgent, Empathetic, Authoritative |
| **Structural Patterns** | Preferred paragraph length, use of lists, rhetorical questions, direct address |
| **Punctuation Personality** | Em-dash frequency, Oxford comma adherence, exclamation point tolerance |
| **Person & POV** | First person / second person / third person distribution |
| **Brand Lexicon** | Frequently used brand-specific terms, preferred phrasing, avoided words |

- Fingerprint generation must complete in **< 30 seconds** for 10 average samples.
- The fingerprint must be stored as a JSON object with a human-readable summary alongside the structured data.

### FR-02: Consistency Scorer
- Accept a single piece of content (paste or file upload: `.txt`, `.md`, `.docx`).
- Return a **composite score 0–100** where:
  - 90–100: Excellent — almost indistinguishable from reference corpus
  - 75–89: Good — minor deviations, acceptable for publication
  - 55–74: Fair — noticeable voice drift in multiple areas
  - 30–54: Poor — significant inconsistency, needs revision
  - 0–29: Off-brand — sounds like a different company entirely
- Return a **dimensional breakdown** showing the score contribution per dimension.
- Return **line-level annotations** on the scored content — highlight passages that are off-voice and explain why.
- Scoring must complete in **< 15 seconds** for content up to 2,000 words.

### FR-03: Fingerprint Management
- Allow users to **name** a fingerprint (e.g., "LinkedIn Voice," "Product Blog Voice").
- Allow users to **delete** a fingerprint.
- Allow users to **export** a fingerprint as a downloadable JSON file.
- Allow users to **import** a fingerprint JSON.
- Store up to **5 fingerprints** per session (localStorage-based in v1, no auth required).

### FR-04: Session Persistence
- v1 is **stateless** — no login, no server-side user accounts.
- Fingerprints and score history are stored in **localStorage**.
- Show a clear warning: "Your data is stored locally. Clearing browser data will erase your fingerprints."
- Provide a one-click **export all** option so users can back up everything.

---

## 1.6 Non-Functional Requirements

| Requirement | Specification |
|---|---|
| **Performance** | P95 fingerprint build: < 30s. P95 score: < 15s. |
| **Availability** | This is a client-side + serverless app. Target 99.5% uptime via Vercel. |
| **Security** | No PII collected. Content submitted for analysis is not stored server-side beyond the API call. API keys must never be exposed client-side. All Gemini calls routed through server-side API routes. |
| **Accessibility** | WCAG 2.1 AA compliance. Keyboard navigable. Screen reader compatible. |
| **Browser Support** | Chrome, Firefox, Safari, Edge — last 2 major versions. |
| **Mobile** | Responsive layout. Mobile is read-only (fingerprint building is desktop-first). |
| **Open Source** | MIT license. README must be complete enough for a developer to self-host in 15 minutes. |
| **Rate Limiting** | Max 10 Gemini API calls per IP per hour. Prevents abuse of self-hosted deployments. |

---

## 1.7 Constraints and Assumptions

- **Gemini 1.5 Pro** is the model. It has a 1M token context window, which is sufficient for the entire corpus + scoring task in a single prompt.
- Users can self-host and supply their own Gemini API key. Hosted demo at `voicecheck.vercel.app` will use a shared key with rate limiting.
- This is **English-only** in v1. Language detection should warn users if non-English content is submitted.
- Gemini's output is **non-deterministic**. Scores for the same content may vary ±3 points across runs. This is acceptable and should be disclosed in the UI.

---

# 2. Product Design Document

## 2.1 Design Philosophy

This product is a **precision tool, not a creative canvas.** The interface must feel like a well-calibrated instrument — confident, uncluttered, and fast. The cognitive overhead of the UI should be near zero. Users came here to get a score, not to be impressed by animations.

Design principles, in priority order:
1. **Clarity over cleverness.** Every element earns its place.
2. **Results are the hero.** The score and annotations dominate the viewport.
3. **Progressive disclosure.** Dimensional breakdown is visible but secondary to the headline score.
4. **Trusting the user.** No hand-holding modals or onboarding flows in v1. The UI is self-evident.

---

## 2.2 Information Architecture

```
VoiceCheck
├── / (Landing / App Shell)
│   ├── Step 1: Build Fingerprint
│   │   ├── Paste samples (textarea x N, add/remove)
│   │   ├── Name fingerprint
│   │   └── Generate Fingerprint → [Loading] → Fingerprint Card
│   ├── Step 2: Score Content
│   │   ├── Select fingerprint
│   │   ├── Paste content (textarea)
│   │   └── Score → [Loading] → Results View
│   └── Results View
│       ├── Headline Score (large, color-coded)
│       ├── Dimensional Breakdown (bar chart)
│       ├── Annotated Content (inline highlights)
│       └── Actions (Re-score, Export, New)
├── /fingerprints (Fingerprint Management)
│   ├── List of saved fingerprints
│   ├── Export / Import / Delete
│   └── View fingerprint details
└── /about (How it works, self-hosting docs)
```

---

## 2.3 Page-by-Page Design Spec

### Page 1: Fingerprint Builder

**Layout:** Two-column on desktop. Left: sample inputs. Right: live status and fingerprint preview once generated.

**Components:**

- **Header bar:** Logo (wordmark only, no icon), GitHub star button, dark mode toggle.
- **Section title:** "Define your brand voice" — 28px, weight 700.
- **Instruction text:** "Paste 10 pieces of content that represent your brand at its best. Blog posts, emails, social copy — anything your best writer produced."
- **Sample input area:** Stacked textareas with labels ("Sample 1", "Sample 2"...). Each has a word count indicator (green when ≥100 words). "+ Add another sample" button below. "Remove" link on each card.
- **Fingerprint name field:** Single text input, placeholder "e.g. Product Blog Voice."
- **CTA button:** "Build Voice Fingerprint" — full-width, primary color. Disabled until ≥ 3 samples meet the minimum word count.
- **Loading state:** Progress indicator with status messages: "Reading your samples...", "Identifying tone patterns...", "Mapping vocabulary tier...", "Building fingerprint..." — gives the impression of meaningful work.
- **Fingerprint card (post-generation):** Displayed in right panel. Shows name, generation timestamp, 8 dimension badges with brief descriptors (e.g., "Tone: Conversational-Professional"), and export button.

**Error states:**
- Sample too short: inline warning under that textarea, "This sample is under 100 words. Add more content for better accuracy."
- Gemini API failure: top-level banner. "Analysis failed. Check your API key or try again." Non-blocking — user can retry without losing their pasted content.

---

### Page 2: Scorer

**Layout:** Single column. Content input at top, results below (reveals on score).

**Components:**

- **Fingerprint selector:** Dropdown with saved fingerprint names. Shows "No fingerprints yet — build one first" if empty with a link to the builder.
- **Content input area:** Large textarea. Placeholder: "Paste the content you want to score here. Emails, blog posts, social copy — any text works." Shows word count live. No minimum (warn but don't block if < 50 words). Max 5,000 words hard limit.
- **CTA button:** "Score This Content" — primary, full-width.
- **Loading state:** Single spinner with rotating status messages. Max 15 seconds.

**Results section (appears below input after score):**

- **Headline score:** Displayed as a large circle dial (SVG, not a library). Score number at center, 0–100. Color fills:
  - 0–29: `#E53E3E` (red)
  - 30–54: `#DD6B20` (orange)
  - 55–74: `#D69E2E` (amber)
  - 75–89: `#38A169` (green)
  - 90–100: `#2B6CB0` (brand blue)
- **Score label:** Text label below dial ("Excellent," "Good," "Fair," "Poor," "Off-Brand").
- **One-line verdict:** "Your content is mostly on-brand. Tone drifts in paragraphs 2 and 4." AI-generated, plain English.
- **Dimensional breakdown:** Horizontal bar chart. 8 bars, one per dimension. Label on left, colored bar, score on right. Bars are color-coded by performance.
- **Annotated content view:** The submitted content rendered as styled text. Passages flagged as off-voice are highlighted:
  - Yellow highlight: Minor deviation.
  - Orange highlight: Moderate deviation.
  - Red highlight: Significant deviation.
  - On hover/click: Tooltip showing dimension violated and brief explanation. Example: "Vocabulary tier spike — this phrase reads at a grade 14 level. Your brand typically writes at grade 9."
- **Actions row:**
  - "Re-score" — clears score, keeps content and fingerprint selected.
  - "Score different content" — clears content only.
  - "Export report" — downloads a markdown or PDF summary of the score + annotations.
  - "Copy score link" — (v2, not v1).

---

### Page 3: Fingerprint Manager

**Layout:** List view. Clean table with action buttons.

**Columns:** Name | Dimensions Summary | Created | Samples | Actions (Export, Delete)

**Detail panel (slide-in or accordion):** Full JSON of fingerprint dimensions, displayed as formatted key-value pairs. Also shows the 8 dimension summaries in prose.

---

## 2.4 Visual Design Spec

### Color Palette

| Token | Hex | Usage |
|---|---|---|
| `--background` | `#FAFAF8` | Page background |
| `--surface` | `#FFFFFF` | Cards, panels |
| `--border` | `#E2E8F0` | Dividers, input borders |
| `--text-primary` | `#1A202C` | Headings, body |
| `--text-secondary` | `#718096` | Labels, metadata |
| `--brand-primary` | `#2B6CB0` | CTAs, links, active states |
| `--score-excellent` | `#2B6CB0` | Score 90–100 |
| `--score-good` | `#38A169` | Score 75–89 |
| `--score-fair` | `#D69E2E` | Score 55–74 |
| `--score-poor` | `#DD6B20` | Score 30–54 |
| `--score-offbrand` | `#E53E3E` | Score 0–29 |
| `--annotation-minor` | `#FEF08A` | Minor voice deviation |
| `--annotation-moderate` | `#FED7AA` | Moderate voice deviation |
| `--annotation-major` | `#FCA5A5` | Major voice deviation |

### Typography

| Role | Font | Size | Weight |
|---|---|---|---|
| Display (hero score) | Inter | 72px | 800 |
| H1 | Inter | 32px | 700 |
| H2 | Inter | 22px | 600 |
| Body | Inter | 16px | 400 |
| Label / Caption | Inter | 13px | 500 |
| Mono (JSON, code) | JetBrains Mono | 14px | 400 |

### Spacing System
- Base unit: 4px
- Component padding: 16px (S), 24px (M), 32px (L)
- Section gaps: 48px
- Max content width: 1140px

### Interaction States
- **Hover on button:** 2px upward translate, box-shadow increase.
- **Active press:** 1px downward translate.
- **Input focus:** 2px brand-primary outline, no box-shadow change.
- **Highlighted annotation hover:** Tooltip fades in, 150ms ease.

---

## 2.5 Responsive Behavior

| Breakpoint | Behavior |
|---|---|
| < 640px (mobile) | Single column. Fingerprint builder collapses samples into accordion. Scoring fully functional. Results in full-width cards. |
| 640–1024px (tablet) | Single column with wider gutters. |
| > 1024px (desktop) | Two-column layout on builder. Full experience. |

---

# 3. Tech Stack

## 3.1 Philosophy

Pick boring technology. This is a text analysis tool, not a distributed system. The stack should be learnable by any contributor in under an hour. Prefer conventions over configuration. No premature optimization.

---

## 3.2 Stack Decisions

### Frontend

| Layer | Choice | Rationale |
|---|---|---|
| Framework | **Next.js 15 (App Router)** | Industry standard, excellent DX, Vercel-native. SSR for the shell, client components for interactive state. |
| Language | **TypeScript** | Type safety for API contracts, especially the Gemini response parsing. Non-negotiable. |
| Styling | **Tailwind CSS v4** | Utility-first, no CSS files to maintain, excellent with design tokens. |
| Component Library | **shadcn/ui** | Unstyled, accessible primitives. We own the styles, not a vendor. Copy-paste, not a package dependency. |
| State Management | **Zustand** | Lightweight, no boilerplate, sufficient for fingerprint and score state. No Redux. |
| Form Handling | **React Hook Form + Zod** | Schema validation co-located with types. Validates sample inputs client-side before API call. |
| Charts | **Recharts** | Simple bar charts for dimensional breakdown. Lightweight enough. |
| Animations | **Framer Motion** | Score dial reveal and result slide-in only. Not sprinkled everywhere. |

### Backend (API Routes in Next.js)

| Layer | Choice | Rationale |
|---|---|---|
| Runtime | **Next.js API Routes (Edge Runtime)** | Co-located with frontend. No separate server to deploy. |
| AI Model | **Google Gemini 1.5 Pro via Google AI SDK** | 1M context window handles entire corpus + scoring in one call. Superior long-context reasoning. |
| Schema Validation | **Zod** | Validates both inbound API requests and outbound Gemini responses. |
| Rate Limiting | **Upstash Redis** (optional for self-hosters) | IP-based rate limiting for hosted demo. Self-hosters can opt out via env var. |

### Storage

| Layer | Choice | Rationale |
|---|---|---|
| Client State | **localStorage** (v1) | No auth, no backend persistence needed in v1. Users own their data. |
| Fingerprint Export | **JSON file download** | Portable, readable, git-committable. |
| Server-side | **None** (v1) | No database. API routes are stateless. Each request is self-contained. |

### Infrastructure

| Layer | Choice | Rationale |
|---|---|---|
| Hosting | **Vercel** | Zero-config Next.js deployment. Free tier sufficient for open-source demo. |
| CI/CD | **GitHub Actions** | Lint, type-check, unit test, and E2E test on every PR. Deploy to Vercel on merge to main. |
| Domain | **voicecheck.dev** (or similar) | TBD. Community decides. |

---

## 3.3 Environment Variables

```env
# Required
GEMINI_API_KEY=your_key_here

# Optional — for hosted deployments with rate limiting
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=

# Optional — feature flags
NEXT_PUBLIC_RATE_LIMIT_ENABLED=true
NEXT_PUBLIC_MAX_SAMPLES=15
NEXT_PUBLIC_MAX_CONTENT_WORDS=5000
```

---

## 3.4 Project Structure

```
voicecheck/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx                    # Builder + Scorer app shell
│   │   ├── fingerprints/
│   │   │   └── page.tsx               # Fingerprint manager
│   │   ├── about/
│   │   │   └── page.tsx               # Docs + self-hosting guide
│   │   └── api/
│   │       ├── fingerprint/
│   │       │   └── route.ts           # POST: build fingerprint
│   │       └── score/
│   │           └── route.ts           # POST: score content
│   ├── components/
│   │   ├── builder/
│   │   │   ├── SampleInput.tsx
│   │   │   ├── SampleList.tsx
│   │   │   └── FingerprintCard.tsx
│   │   ├── scorer/
│   │   │   ├── ContentInput.tsx
│   │   │   ├── ScoreDial.tsx
│   │   │   ├── DimensionalBreakdown.tsx
│   │   │   └── AnnotatedContent.tsx
│   │   └── ui/                        # shadcn/ui components
│   ├── lib/
│   │   ├── gemini/
│   │   │   ├── client.ts              # Gemini SDK init
│   │   │   ├── fingerprint.ts         # Fingerprint prompt + parser
│   │   │   ├── scorer.ts              # Scoring prompt + parser
│   │   │   └── prompts.ts             # All prompt templates
│   │   ├── storage/
│   │   │   └── fingerprints.ts        # localStorage CRUD helpers
│   │   └── rate-limit.ts
│   ├── types/
│   │   ├── fingerprint.ts             # Zod schema + inferred types
│   │   └── score.ts                   # Zod schema + inferred types
│   └── store/
│       └── app.ts                     # Zustand store
├── e2e/                               # Playwright tests
├── __tests__/                         # Jest unit tests
├── .github/
│   └── workflows/
│       ├── ci.yml
│       └── deploy.yml
├── CLAUDE.md
├── CONTRIBUTING.md
└── README.md
```

---

## 3.5 Gemini Prompt Architecture

### Fingerprint Prompt (system + user)

The fingerprint prompt must:
1. Receive all N sample texts in a single structured prompt.
2. Instruct Gemini to analyze across all 8 dimensions.
3. Return a **strict JSON object** conforming to the `VoiceFingerprint` Zod schema.
4. Never hallucinate sample content — it analyzes what is given.

Key design decision: Use Gemini's **structured output / JSON mode** to guarantee parseable responses. Do not parse free-text.

### Scoring Prompt (system + user)

The scoring prompt must:
1. Receive the full fingerprint JSON + the content to score.
2. Return a **strict JSON object** conforming to the `ScoreResult` Zod schema.
3. Include a score 0–100, dimensional scores, and an array of annotation objects (each with: `start_char`, `end_char`, `dimension`, `severity`, `explanation`).
4. The `explanation` field must be ≤ 25 words — it appears in a tooltip.

Both prompts use **temperature 0.2** for reproducibility. Lower is better for analytical tasks.

---

# 4. QA Testing Plan

## 4.1 Testing Philosophy

> "Ship when it's right, not when it's done." A product that gives inconsistent scores is worse than useless — it destroys trust in the entire category. We break it 3 times in staging before we go to production. Not twice. Not once.

We follow a **3-Gate model:**
- **Gate 1:** Unit + Integration tests pass in CI (automated, every PR).
- **Gate 2:** QA Engineer runs the manual test plan in staging (before each release).
- **Gate 3:** Chaos / stress tests in a production-mirrored environment (before v1.0 launch and each major version).

We do not ship if any P0 test fails. We do not waive P0 tests for schedule.

---

## 4.2 Test Types and Coverage Targets

| Type | Tool | Coverage Target |
|---|---|---|
| Unit Tests | Jest + React Testing Library | 80% line coverage on `lib/` |
| Integration Tests | Jest (with Gemini mocked) | All API routes tested end-to-end with mock |
| E2E Tests | Playwright | All P0 user stories covered |
| Visual Regression | Playwright screenshots | Score dial, annotation colors |
| Accessibility | axe-core via Playwright | Zero critical violations |
| Performance | Lighthouse CI | Performance ≥ 90, Accessibility ≥ 95 |
| Security | npm audit + manual | Zero high/critical vulnerabilities |
| Stress Tests | k6 | See Gate 3 below |

---

## 4.3 Unit Tests

### `lib/gemini/fingerprint.ts`

| Test ID | Test Case | Pass Condition |
|---|---|---|
| U-01 | Parse valid Gemini JSON response into VoiceFingerprint type | No Zod errors, all 8 fields present |
| U-02 | Handle malformed JSON from Gemini (missing fields) | Throws `FingerprintParseError`, not an unhandled exception |
| U-03 | Handle empty string Gemini response | Throws `FingerprintParseError` |
| U-04 | Word count calculation for a sample | Returns correct count, handles punctuation edge cases |
| U-05 | Sample minimum word count validation (< 100 words) | Returns validation error, not passed to API |

### `lib/gemini/scorer.ts`

| Test ID | Test Case | Pass Condition |
|---|---|---|
| U-06 | Parse valid Gemini score response into ScoreResult type | No Zod errors, score is integer 0–100 |
| U-07 | Annotation array is sorted by start_char ascending | Order preserved correctly |
| U-08 | Annotation explanations truncated at 25 words | No annotation explanation exceeds 25 words |
| U-09 | Score clamped to 0–100 | Even if Gemini returns 101 or -1, output is clamped |
| U-10 | Dimensional scores sum within composite range | Weighted average logic is correct |

### `lib/storage/fingerprints.ts`

| Test ID | Test Case | Pass Condition |
|---|---|---|
| U-11 | Save fingerprint to localStorage | Retrievable by ID |
| U-12 | List all fingerprints | Returns array sorted by created_at desc |
| U-13 | Delete fingerprint | No longer returned in list |
| U-14 | Export fingerprint as JSON string | Valid JSON, parseable back to VoiceFingerprint |
| U-15 | Import fingerprint JSON (valid) | Stored and retrievable |
| U-16 | Import fingerprint JSON (malformed) | Returns parse error, existing fingerprints intact |
| U-17 | Exceed 5 fingerprint limit | Returns limit error, existing fingerprints intact |

### `components/scorer/ScoreDial.tsx`

| Test ID | Test Case | Pass Condition |
|---|---|---|
| U-18 | Renders correct color for score 95 (excellent) | `--score-excellent` color applied |
| U-19 | Renders correct color for score 20 (off-brand) | `--score-offbrand` color applied |
| U-20 | Score label matches score bucket | "Excellent" for 90+, etc. |

---

## 4.4 Integration Tests (API Routes — Gemini Mocked)

| Test ID | Endpoint | Scenario | Pass Condition |
|---|---|---|---|
| I-01 | `POST /api/fingerprint` | Valid payload: 10 samples, name provided | 200, returns VoiceFingerprint JSON |
| I-02 | `POST /api/fingerprint` | Only 2 samples (below minimum) | 400, error message "Minimum 3 samples required" |
| I-03 | `POST /api/fingerprint` | Sample with 50 words | 400, error identifies which sample is too short |
| I-04 | `POST /api/fingerprint` | 16 samples (above maximum) | 400, error message |
| I-05 | `POST /api/fingerprint` | Missing API key env var | 500, generic error (no key leak) |
| I-06 | `POST /api/fingerprint` | Gemini returns malformed JSON | 502, error "Analysis failed, please retry" |
| I-07 | `POST /api/score` | Valid fingerprint + content | 200, returns ScoreResult JSON |
| I-08 | `POST /api/score` | Empty content string | 400, validation error |
| I-09 | `POST /api/score` | Content > 5000 words | 400, content too long error |
| I-10 | `POST /api/score` | Invalid fingerprint schema | 400, schema validation error |
| I-11 | `POST /api/fingerprint` | Rate limit exceeded | 429, retry-after header set |
| I-12 | `POST /api/score` | Rate limit exceeded | 429, retry-after header set |

---

## 4.5 End-to-End Tests (Playwright)

All E2E tests run against a staging environment with a real Gemini API key and known fixture content.

### Fixture Content
We maintain two fixture sets:
- **Reference corpus:** 10 samples of Stripe's public blog content (consistent, formal-technical voice).
- **Off-brand content:** 5 samples written in an informal, emoji-heavy, Gen-Z social media style.
- **On-brand content:** 3 samples written in the same Stripe-like voice as the reference corpus.

### Test Suite

| Test ID | Scenario | Steps | Pass Condition |
|---|---|---|---|
| E2E-01 | Happy path: build fingerprint | Paste 10 samples → name fingerprint → click Build → wait | Fingerprint card appears with 8 dimension summaries, no errors |
| E2E-02 | Happy path: score on-brand content | Select fingerprint → paste on-brand fixture → Score | Score ≥ 75 |
| E2E-03 | Happy path: score off-brand content | Select fingerprint → paste off-brand fixture → Score | Score ≤ 50 |
| E2E-04 | Annotations present | Complete E2E-03 | At least 3 highlighted passages visible in annotated view |
| E2E-05 | Annotation tooltip | Hover over a highlighted passage | Tooltip visible with dimension name and explanation |
| E2E-06 | Dimensional breakdown renders | Complete any score | 8 bars visible, no bars at 0 or missing |
| E2E-07 | Fingerprint persists after reload | Build fingerprint → reload page | Fingerprint appears in selector dropdown |
| E2E-08 | Export fingerprint | Click export on fingerprint card | JSON file downloaded, valid VoiceFingerprint schema |
| E2E-09 | Import fingerprint | Upload exported JSON | Fingerprint appears in list, usable for scoring |
| E2E-10 | Delete fingerprint | Delete from manager | Gone from list, not in selector |
| E2E-11 | Re-score flow | Score content → edit text → Re-score | New score displayed, old score replaced |
| E2E-12 | Word count guard — sample too short | Paste 50-word sample | Warning shown, Build button disabled |
| E2E-13 | Word count guard — content too long | Paste 5001-word content | Warning shown, Score button disabled or error returned |
| E2E-14 | No fingerprints state | Fresh session, go to scorer | "No fingerprints yet" state visible with CTA to builder |
| E2E-15 | Mobile layout | Test on 390px viewport | All core actions accessible, no horizontal overflow |
| E2E-16 | Keyboard navigation | Tab through entire builder flow | All interactive elements reachable and operable by keyboard |
| E2E-17 | Accessibility (axe scan) | Run axe on all 3 pages | Zero critical or serious violations |
| E2E-18 | Score export (report download) | Click "Export report" | Markdown file downloaded with score, breakdown, annotations |

---

## 4.6 Visual Regression Tests

Run Playwright screenshot comparison on:
- Score dial at values: 15, 42, 65, 82, 96
- Annotated content with all 3 severity levels present
- Dimensional breakdown chart (full 8 bars)
- Empty state (no fingerprints)
- Loading state (spinner)

Threshold: < 1% pixel difference allowed. Any change requires deliberate review.

---

## 4.7 Gate 3: Stress and Chaos Tests

Run before v1.0 launch and any major version bump.

### Load Tests (k6)

| Test | Config | Pass Condition |
|---|---|---|
| Fingerprint build under load | 50 concurrent users, 10 min | P95 latency < 35s, error rate < 1% |
| Score under load | 100 concurrent users, 10 min | P95 latency < 20s, error rate < 1% |
| Rate limiter enforcement | Exceed 10 req/hour from single IP | 429 returned, no 500s, no key exposure |
| Sustained load | 20 concurrent users, 60 min | No memory leaks, no degradation in P95 |

### Chaos Tests (manual, pre-launch)

| Test | Procedure | Pass Condition |
|---|---|---|
| Gemini API outage | Set `GEMINI_API_KEY` to invalid, run scoring | Error shown gracefully, no unhandled exceptions, no key in client response |
| Malformed Gemini response | Mock Gemini to return `"sure here's your analysis"` (no JSON) | 502 returned with user-friendly message |
| localStorage full | Set localStorage to near browser limit, add fingerprint | Error caught, user notified, no data corruption |
| Very long content | Submit 4,999-word content (near limit) | Scores correctly, annotations present |
| Emoji-heavy content | Submit content with dense emoji characters | Does not crash, handles unicode gracefully |
| Non-English content | Submit French content | Warning displayed: "Content may not be in English. Results may be less accurate." |
| Concurrent fingerprint build | Two browser tabs both building fingerprint simultaneously | Both complete independently, no state collision |

### 3-Break Rule
Engineering must demonstrate **3 deliberate breaks** before go-live:
1. **Break 1:** Force a Gemini API failure and confirm graceful degradation.
2. **Break 2:** Submit deliberately adversarial content (very long, emoji-heavy, mixed languages) and confirm no crashes.
3. **Break 3:** Run the full k6 load test and confirm the rate limiter holds under pressure.

Document all 3 breaks in the release notes under "Chaos Testing Log."

---

## 4.8 Security Checklist

- [ ] `GEMINI_API_KEY` never appears in client-side JavaScript bundles (verify with `next build --debug`)
- [ ] All API inputs validated with Zod before processing
- [ ] Rate limiting prevents API key exhaustion
- [ ] No user content is logged server-side
- [ ] No third-party analytics scripts in v1 (or only self-hosted Plausible)
- [ ] `npm audit` returns zero high/critical findings
- [ ] Content Security Policy headers set via `next.config.ts`
- [ ] No SQL injection surface (no database in v1)
- [ ] CORS restricted to same-origin for API routes

---

# 5. Product Workflow

## 5.1 User-Facing Workflow

```
┌─────────────────────────────────────────────────────────────┐
│                    VOICECHECK USER FLOW                      │
└─────────────────────────────────────────────────────────────┘

NEW USER
   │
   ▼
┌──────────────────────────────┐
│  STEP 1: Build Fingerprint   │
│                              │
│  1. Paste 3–15 samples       │
│  2. Each ≥ 100 words         │
│  3. Name your fingerprint    │
│  4. Click "Build"            │
└──────────┬───────────────────┘
           │
           ▼ POST /api/fingerprint
┌──────────────────────────────┐
│  PROCESSING (< 30s)          │
│                              │
│  "Reading your samples..."   │
│  "Mapping vocabulary..."     │
│  "Building fingerprint..."   │
└──────────┬───────────────────┘
           │
           ├── ERROR → Show retry UI, preserve samples
           │
           ▼
┌──────────────────────────────┐
│  FINGERPRINT CARD            │
│                              │
│  ✓ 8 dimension summaries     │
│  ✓ Saved to localStorage     │
│  ✓ Export button available   │
└──────────┬───────────────────┘
           │
           ▼
┌──────────────────────────────┐
│  STEP 2: Score Content       │
│                              │
│  1. Select fingerprint       │
│  2. Paste content to score   │
│  3. Click "Score"            │
└──────────┬───────────────────┘
           │
           ▼ POST /api/score
┌──────────────────────────────┐
│  PROCESSING (< 15s)          │
└──────────┬───────────────────┘
           │
           ├── ERROR → Show retry UI, preserve content
           │
           ▼
┌──────────────────────────────┐
│  RESULTS VIEW                │
│                              │
│  • Headline score (0–100)    │
│  • One-line verdict          │
│  • Dimensional breakdown     │
│  • Annotated content         │
└──────────┬───────────────────┘
           │
      ┌────┴────────────┬──────────────────┐
      ▼                 ▼                  ▼
  Re-score         Export report      Score new
  (edit &          (download .md)     content
  resubmit)
```

---

## 5.2 Technical Request Flow

```
CLIENT BROWSER
│
│  User clicks "Build Voice Fingerprint"
│
▼
NEXT.JS CLIENT COMPONENT
│  • Validates form with Zod (word counts, min samples)
│  • Shows loading state
│  • Sends POST to /api/fingerprint
│
▼
NEXT.JS API ROUTE: /api/fingerprint (Edge Runtime)
│  1. Parse + validate request body with Zod
│  2. Check rate limit (Upstash or memory-based)
│  3. Build fingerprint prompt from templates
│  4. Call Gemini 1.5 Pro with temperature=0.2
│  5. Parse response with Zod schema
│  6. Return VoiceFingerprint JSON
│
▼
GOOGLE GEMINI 1.5 PRO
│  Receives: all N samples + system prompt
│  Returns: structured JSON (enforced via JSON mode)
│
▼
CLIENT BROWSER
│  • Receives VoiceFingerprint
│  • Saves to localStorage via storage lib
│  • Renders fingerprint card
│  • Updates Zustand store
```

```
CLIENT BROWSER
│
│  User clicks "Score This Content"
│
▼
NEXT.JS CLIENT COMPONENT
│  • Retrieves selected fingerprint from Zustand store
│  • Validates content (not empty, within word limit)
│  • Sends POST to /api/score
│    Body: { fingerprint: VoiceFingerprint, content: string }
│
▼
NEXT.JS API ROUTE: /api/score (Edge Runtime)
│  1. Parse + validate request body with Zod
│  2. Check rate limit
│  3. Build scoring prompt (fingerprint JSON + content)
│  4. Call Gemini 1.5 Pro with temperature=0.2
│  5. Parse ScoreResult JSON with Zod
│  6. Clamp score to 0–100
│  7. Sort annotations by start_char
│  8. Return ScoreResult JSON
│
▼
GOOGLE GEMINI 1.5 PRO
│  Receives: fingerprint + content + scoring system prompt
│  Returns: { score, verdict, dimensions, annotations[] }
│
▼
CLIENT BROWSER
│  • Receives ScoreResult
│  • Renders score dial (animated reveal)
│  • Renders dimensional breakdown
│  • Overlays annotations on content text
│  • Appends to score history in localStorage
```

---

## 5.3 Data Models

### VoiceFingerprint

```typescript
const VoiceFingerprintSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1).max(80),
  created_at: z.string().datetime(),
  sample_count: z.number().int().min(3).max(15),
  dimensions: z.object({
    tone: z.object({
      primary: z.enum(["formal", "conversational", "technical", "playful"]),
      distribution: z.record(z.number().min(0).max(1)),
      description: z.string(),
    }),
    sentence_rhythm: z.object({
      avg_length: z.number(),
      short_pct: z.number(),   // < 10 words
      medium_pct: z.number(),  // 10–25 words
      long_pct: z.number(),    // > 25 words
      description: z.string(),
    }),
    vocabulary_tier: z.object({
      flesch_kincaid_grade: z.number(),
      latinate_ratio: z.number().min(0).max(1),
      description: z.string(),
    }),
    emotional_register: z.object({
      primary: z.enum(["aspirational", "informative", "urgent", "empathetic", "authoritative"]),
      secondary: z.string().optional(),
      description: z.string(),
    }),
    structural_patterns: z.object({
      avg_paragraph_length: z.number(),
      uses_lists: z.boolean(),
      uses_rhetorical_questions: z.boolean(),
      uses_direct_address: z.boolean(),
      description: z.string(),
    }),
    punctuation_personality: z.object({
      em_dash_frequency: z.enum(["rare", "occasional", "frequent"]),
      oxford_comma: z.boolean(),
      exclamation_tolerance: z.enum(["none", "rare", "moderate", "frequent"]),
      description: z.string(),
    }),
    person_pov: z.object({
      first_person_pct: z.number(),
      second_person_pct: z.number(),
      third_person_pct: z.number(),
      description: z.string(),
    }),
    brand_lexicon: z.object({
      preferred_terms: z.array(z.string()).max(20),
      avoided_terms: z.array(z.string()).max(10),
      description: z.string(),
    }),
  }),
  summary: z.string(),  // 2–3 sentence human-readable overview
});
```

### ScoreResult

```typescript
const AnnotationSchema = z.object({
  start_char: z.number().int().min(0),
  end_char: z.number().int().min(0),
  dimension: z.enum([
    "tone", "sentence_rhythm", "vocabulary_tier", "emotional_register",
    "structural_patterns", "punctuation_personality", "person_pov", "brand_lexicon"
  ]),
  severity: z.enum(["minor", "moderate", "major"]),
  explanation: z.string().max(200),
});

const ScoreResultSchema = z.object({
  score: z.number().int().min(0).max(100),
  label: z.enum(["excellent", "good", "fair", "poor", "off-brand"]),
  verdict: z.string().max(200),
  dimensional_scores: z.record(z.number().int().min(0).max(100)),
  annotations: z.array(AnnotationSchema),
  scored_at: z.string().datetime(),
  fingerprint_id: z.string().uuid(),
  content_word_count: z.number().int(),
});
```

---

## 5.4 Development Workflow (Engineering Team)

### Branch Strategy
- `main` → production (auto-deploys to Vercel)
- `develop` → staging (auto-deploys to Vercel preview)
- Feature branches: `feat/feature-name`
- Bug branches: `fix/bug-description`

### PR Requirements
- Every PR requires:
  - [ ] All unit tests pass
  - [ ] All integration tests pass
  - [ ] Linting passes (`npm run lint`)
  - [ ] Type checking passes (`npm run type-check`)
  - [ ] At least one reviewer approval
  - [ ] PR description includes: What, Why, How to Test
- E2E tests run on staging after merge to `develop`

### Release Process
1. Merge `develop` → `main` via PR.
2. CI runs full suite including E2E.
3. GitHub Actions deploys to Vercel.
4. Run Gate 2 manual test plan against production URL.
5. Tag release: `git tag v1.x.x`.

### Commit Convention
Follow Conventional Commits:
- `feat:` new feature
- `fix:` bug fix
- `test:` test additions
- `docs:` documentation only
- `chore:` tooling, deps

---

## 5.5 Open Source Contribution Workflow

```
Community Contributor
│
├── Opens Issue (bug or feature request)
│   └── Uses provided issue templates
│
├── Forks repo + creates feature branch
│
├── Implements change
│   └── Must include: tests, updated docs if needed
│
├── Opens PR against `develop`
│   └── CI must pass
│
├── Maintainer review (within 72 hours)
│   ├── Approved → squash merge to `develop`
│   └── Changes requested → contributor revises
│
└── Included in next release
```

**Maintainer Responsibilities:**
- Respond to issues within 5 business days.
- Review PRs within 72 hours of submission.
- Maintain a `ROADMAP.md` showing what's planned for v2.
- Keep `CONTRIBUTING.md` updated with development setup instructions.

---

# 6. KPIs and Success Metrics

## 6.1 North Star Metric

**Weekly Active Scorers (WAS):** The number of unique sessions (by browser fingerprint / localStorage presence) that complete at least one scoring action per week.

This metric captures actual value delivery. A user who builds a fingerprint but never scores content has not yet realized value. A user who scores is using the product for its intended purpose.

**v1 Target (90 days post-launch):** 500 Weekly Active Scorers.

---

## 6.2 Product Health Metrics

### Acquisition

| Metric | Description | Target (90d) |
|---|---|---|
| GitHub Stars | Signal of developer interest | 500 stars |
| GitHub Forks | Signal of self-hosters | 50 forks |
| Unique Sessions (weekly) | Raw traffic | 2,000 / week |
| Demo Site Visitors | Via Vercel analytics | Trending up week-over-week |

### Activation

| Metric | Description | Target |
|---|---|---|
| Fingerprint Completion Rate | % of sessions that successfully build a fingerprint | > 60% |
| Sample Adequacy Rate | % of fingerprints built with ≥ 7 samples (not just the minimum 3) | > 50% |
| Time to First Fingerprint | Median time from landing to fingerprint card appearing | < 8 minutes |
| Time to First Score | Median time from landing to first score result | < 12 minutes |

### Engagement

| Metric | Description | Target |
|---|---|---|
| Scores per Session | Average number of scoring actions per active session | > 2 |
| Re-score Rate | % of scored content that is re-scored in same session | > 30% (indicates iteration behavior — the product working) |
| Fingerprint Retention | % of returning sessions with an existing fingerprint | > 40% (after week 2) |
| Export Rate | % of fingerprints that get exported | > 20% (proxy for sharing and real adoption) |

### Quality

| Metric | Description | Target |
|---|---|---|
| API Error Rate | % of fingerprint or score requests returning 4xx/5xx | < 2% |
| P95 Fingerprint Latency | 95th percentile fingerprint build time | < 30s |
| P95 Score Latency | 95th percentile score time | < 15s |
| Score Distribution | Spread of scores returned (not clustered at extremes) | Approximately normal distribution centered 60–75 |

The score distribution metric is important: if 80% of scores come back at 90+, the model is not discriminating well. If 80% come back below 30, it's too harsh. A healthy distribution validates model quality.

---

## 6.3 Qualitative Success Signals

These cannot be dashboarded but must be actively monitored:

- **GitHub Issues:** Users reporting that the score "felt right" (even anecdotally). Watch for complaints that scores feel random or unreliable — this is the existential risk for the product.
- **Community Discussions:** Are people sharing their fingerprints? Are teams adopting it? Look for mentions on Hacker News, Product Hunt, Twitter/X.
- **Self-Hosting Adoption:** Stars-to-forks ratio above 10:1 indicates primarily curious observers. Below 10:1 indicates meaningful self-hosting adoption.

---

## 6.4 Launch Milestones

| Milestone | Criteria | Target Date |
|---|---|---|
| Alpha | Gate 1 and Gate 2 complete. Core flow works end-to-end. | Week 2 |
| Beta (invite) | Gate 3 complete. 10 external beta testers with real content. Feedback collected. | Week 4 |
| v1.0 Public Launch | All P0 tests passing. README complete. Product Hunt submission ready. | Week 6 |
| v1.1 | Batch scoring (US-10), score history (US-08), import fingerprint (US-09) | Week 10 |
| v2.0 Evaluation | API access, team accounts, Slack integration | Week 16 (if WAS target met) |

---

## 6.5 Anti-Metrics (What We Will Not Optimize For)

- **Time on site:** We want users to get their score fast and leave to act on it. Long sessions mean confusion, not engagement.
- **Pageviews:** This is a tool, not media. Pageviews are noise.
- **Vanity GitHub stars without retention:** Stars from Product Hunt launches that don't convert to weekly users are worthless.
- **Gemini API call volume:** High volume without corresponding user value means abuse or bad UX loops. Monitor the ratio of API calls to unique users.

---

## 6.6 Feedback Loops and Iteration Cadence

- **Week 1–2 (pre-launch):** Internal dogfooding. PM and engineers score real content every day. Report bugs in real-time.
- **Week 3–4 (beta):** 10 beta testers run structured sessions. PM conducts 30-minute interviews with each. Key question: "Did the score match your intuition about the content's voice?"
- **Month 2 (post-launch):** Weekly metrics review. Monthly roadmap review. Any P0 user complaint about scoring accuracy triggers an immediate investigation and model prompt revision.

The most important feedback mechanism: **the score must feel right to the user.** If it doesn't, the product has failed regardless of uptime, latency, or GitHub stars. We validate this with qualitative research, not just analytics.

---

*End of Document*

---

**Revision History**

| Version | Date | Author | Changes |
|---|---|---|---|
| 0.1 | 2026-04-15 | Product | Initial draft — all sections |
| 1.0 | TBD | Product + Eng | Post-review, pre-engineering kickoff |

**Review Required From:**
- Engineering Lead: Tech stack sign-off, feasibility of Gemini structured output
- Design: Annotation hover interaction, mobile scorer layout
- QA Lead: Gate 3 k6 test configuration, chaos test ownership
