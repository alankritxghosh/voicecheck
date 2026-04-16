# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e/voice-check.spec.ts >> VoiceCheck E2E Suite >> E2E-07: Fingerprint persists after reload
- Location: e2e/voice-check.spec.ts:77:7

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: expect(locator).toBeVisible() failed

Locator: locator('h4').filter({ hasText: 'Summary' })
Expected: visible
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 60000ms
  - waiting for locator('h4').filter({ hasText: 'Summary' })

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - main [ref=e2]:
    - generic [ref=e4]:
      - generic [ref=e5]:
        - img [ref=e6]
        - heading "VoiceCheck" [level=1] [ref=e8]
      - generic [ref=e9]:
        - link [ref=e10] [cursor=pointer]:
          - /url: https://github.com
          - img [ref=e11]
        - button "Dark Mode" [ref=e15]
    - generic [ref=e17]:
      - tablist [ref=e19]:
        - tab "1. Build Fingerprint" [selected] [ref=e20]:
          - img
          - text: 1. Build Fingerprint
        - tab "2. Score Content" [ref=e21]:
          - img
          - text: 2. Score Content
      - generic [ref=e22]:
        - img [ref=e23]
        - paragraph [ref=e25]: "[GoogleGenerativeAI Error]: Error fetching from https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent: [404 Not Found] models/gemini-1.5-pro is not found for API version v1beta, or is not supported for generateContent. Call ListModels to see the list of available models and their supported methods."
      - tabpanel "1. Build Fingerprint" [ref=e26]:
        - generic [ref=e27]:
          - generic [ref=e28]:
            - generic [ref=e29]:
              - heading "Define your brand voice" [level=2] [ref=e30]
              - paragraph [ref=e31]: Paste 10 pieces of content that represent your brand at its best. Blog posts, emails, social copy — anything your best writer produced.
            - generic [ref=e32]:
              - generic [ref=e33]:
                - text: Fingerprint Name
                - textbox "e.g. Product Blog Voice" [ref=e34]: Persistent Voice
              - generic [ref=e35]:
                - generic [ref=e36]:
                  - generic [ref=e38]: Sample 1
                  - textbox "Paste your on-brand sample here (min 100 words)..." [ref=e39]: Stripe is a financial infrastructure platform for businesses. Millions of companies—from the world’s largest enterprises to the most ambitious startups—use Stripe to accept payments, grow their revenue, and accelerate new business opportunities. Stripe is a financial infrastructure platform for businesses. Millions of companies—from the world’s largest enterprises to the most ambitious startups—use Stripe to accept payments, grow their revenue, and accelerate new business opportunities. Stripe is a financial infrastructure platform for businesses. Millions of companies—from the world’s largest enterprises to the most ambitious startups—use Stripe to accept payments, grow their revenue, and accelerate new business opportunities. Stripe is a financial infrastructure platform for businesses. Millions of companies—from the world’s largest enterprises to the most ambitious startups—use Stripe to accept payments, grow their revenue, and accelerate new business opportunities. Stripe is a financial infrastructure platform for businesses. Millions of companies—from the world’s largest enterprises to the most ambitious startups—use Stripe to accept payments, grow their revenue, and accelerate new business opportunities.
                  - generic [ref=e41]: 160 words ✓
                - generic [ref=e42]:
                  - generic [ref=e44]: Sample 2
                  - textbox "Paste your on-brand sample here (min 100 words)..." [ref=e45]: We help businesses of every size—from new startups to public companies—accept payments and manage their businesses online. Stripe has always been a developer-first company. We build tools that make it easy for developers to integrate payments into their applications. We help businesses of every size—from new startups to public companies—accept payments and manage their businesses online. Stripe has always been a developer-first company. We build tools that make it easy for developers to integrate payments into their applications. We help businesses of every size—from new startups to public companies—accept payments and manage their businesses online. Stripe has always been a developer-first company. We build tools that make it easy for developers to integrate payments into their applications. We help businesses of every size—from new startups to public companies—accept payments and manage their businesses online. Stripe has always been a developer-first company. We build tools that make it easy for developers to integrate payments into their applications. We help businesses of every size—from new startups to public companies—accept payments and manage their businesses online. Stripe has always been a developer-first company. We build tools that make it easy for developers to integrate payments into their applications.
                  - generic [ref=e47]: 195 words ✓
                - generic [ref=e48]:
                  - generic [ref=e50]: Sample 3
                  - textbox "Paste your on-brand sample here (min 100 words)..." [ref=e51]: Our mission is to increase the GDP of the internet. We build infrastructure that allows businesses to transact online as easily as they do in the physical world. This requires a focus on reliability, security, and scalability. Our mission is to increase the GDP of the internet. We build infrastructure that allows businesses to transact online as easily as they do in the physical world. This requires a focus on reliability, security, and scalability. Our mission is to increase the GDP of the internet. We build infrastructure that allows businesses to transact online as easily as they do in the physical world. This requires a focus on reliability, security, and scalability. Our mission is to increase the GDP of the internet. We build infrastructure that allows businesses to transact online as easily as they do in the physical world. This requires a focus on reliability, security, and scalability. Our mission is to increase the GDP of the internet. We build infrastructure that allows businesses to transact online as easily as they do in the physical world. This requires a focus on reliability, security, and scalability.
                  - generic [ref=e53]: 185 words ✓
                - button "Add another sample" [ref=e54]:
                  - img
                  - text: Add another sample
                - generic [ref=e55]: 3 of 15 samples added. 10 recommended.
              - button "Build Voice Fingerprint" [ref=e56]
          - complementary [ref=e57]:
            - generic [ref=e58]:
              - img [ref=e60]
              - paragraph [ref=e69]: Your fingerprint will appear here once generated.
  - button "Open Next.js Dev Tools" [ref=e75] [cursor=pointer]:
    - img [ref=e76]
  - alert [ref=e79]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | // Fixtures (repeated to ensure > 100 words)
  4  | const STRIPE_CORPUS = [
  5  |   "Stripe is a financial infrastructure platform for businesses. Millions of companies—from the world’s largest enterprises to the most ambitious startups—use Stripe to accept payments, grow their revenue, and accelerate new business opportunities. ".repeat(5),
  6  |   "We help businesses of every size—from new startups to public companies—accept payments and manage their businesses online. Stripe has always been a developer-first company. We build tools that make it easy for developers to integrate payments into their applications. ".repeat(5),
  7  |   "Our mission is to increase the GDP of the internet. We build infrastructure that allows businesses to transact online as easily as they do in the physical world. This requires a focus on reliability, security, and scalability. ".repeat(5),
  8  | ];
  9  | 
  10 | const OFF_BRAND_SAMPLE = "OMG you guys! 🚀 Stripe is literally so aesthetic and cool! If you wanna get those gains and stack that bread, you gotta use Stripe. It's giving main character energy fr fr. No cap, this is the best way to get paid. Periodt. 💅✨";
  11 | 
  12 | test.describe('VoiceCheck E2E Suite', () => {
  13 |   test.beforeEach(async ({ page }) => {
  14 |     await page.goto('http://localhost:3000');
  15 |     // Ensure page is ready
  16 |     await expect(page.getByText('Define your brand voice')).toBeVisible();
  17 |   });
  18 | 
  19 |   test('E2E-01: Happy path: build fingerprint', async ({ page }) => {
  20 |     await page.getByPlaceholder('e.g. Product Blog Voice').fill('Stripe Blog Voice');
  21 |     
  22 |     const textareas = await page.locator('textarea').all();
  23 |     for (let i = 0; i < 3; i++) {
  24 |       await textareas[i].fill(STRIPE_CORPUS[i]);
  25 |     }
  26 |     
  27 |     await page.getByRole('button', { name: 'Build Voice Fingerprint' }).click();
  28 |     
  29 |     // Check loading state
  30 |     await expect(page.getByText('Reading your samples...').or(page.getByText('Building fingerprint...'))).toBeVisible();
  31 |     
  32 |     // Check result card (wait up to 60s for Gemini)
  33 |     await expect(page.locator('h4', { hasText: 'Summary' })).toBeVisible({ timeout: 60000 });
  34 |     await expect(page.getByText('Stripe Blog Voice')).toBeVisible();
  35 |   });
  36 | 
  37 |   test('E2E-02/03/04: Happy path: score content and annotations', async ({ page }) => {
  38 |     test.setTimeout(90000); // Extended timeout for double Gemini call
  39 | 
  40 |     // 1. Build fingerprint first
  41 |     await page.getByPlaceholder('e.g. Product Blog Voice').fill('Stripe Test');
  42 |     const textareas = await page.locator('textarea').all();
  43 |     for (let i = 0; i < 3; i++) {
  44 |       await textareas[i].fill(STRIPE_CORPUS[i]);
  45 |     }
  46 |     await page.getByRole('button', { name: 'Build Voice Fingerprint' }).click();
  47 |     await expect(page.locator('h4', { hasText: 'Summary' })).toBeVisible({ timeout: 60000 });
  48 | 
  49 |     // 2. Go to Scorer tab
  50 |     await page.getByRole('tab', { name: '2. Score Content' }).click();
  51 |     
  52 |     // 3. Select fingerprint
  53 |     await page.getByRole('combobox').click();
  54 |     await page.getByRole('option', { name: 'Stripe Test' }).click();
  55 | 
  56 |     // 4. Paste off-brand content
  57 |     await page.getByPlaceholder('Paste the content you want to score here...').fill(OFF_BRAND_SAMPLE);
  58 |     await page.getByRole('button', { name: 'Score This Content' }).click();
  59 | 
  60 |     // 5. Check score (should be low)
  61 |     const scoreElement = page.locator('.text-6xl');
  62 |     await expect(scoreElement).toBeVisible({ timeout: 30000 });
  63 |     const scoreText = await scoreElement.innerText();
  64 |     const score = parseInt(scoreText);
  65 |     expect(score).toBeLessThan(75); // OFF_BRAND_SAMPLE should be clearly non-excellent
  66 | 
  67 |     // 6. Check annotations
  68 |     await expect(page.locator('mark')).not.toHaveCount(0);
  69 |   });
  70 | 
  71 |   test('E2E-12: Word count guard — sample too short', async ({ page }) => {
  72 |     await page.locator('textarea').first().fill("Too short sample");
  73 |     await expect(page.getByText('words (min 100)').first()).toBeVisible();
  74 |     await expect(page.getByRole('button', { name: 'Build Voice Fingerprint' })).toBeDisabled();
  75 |   });
  76 | 
  77 |   test('E2E-07: Fingerprint persists after reload', async ({ page }) => {
  78 |     await page.getByPlaceholder('e.g. Product Blog Voice').fill('Persistent Voice');
  79 |     const textareas = await page.locator('textarea').all();
  80 |     for (let i = 0; i < 3; i++) {
  81 |       await textareas[i].fill(STRIPE_CORPUS[i]);
  82 |     }
  83 |     await page.getByRole('button', { name: 'Build Voice Fingerprint' }).click();
> 84 |     await expect(page.locator('h4', { hasText: 'Summary' })).toBeVisible({ timeout: 60000 });
     |                                                              ^ Error: expect(locator).toBeVisible() failed
  85 | 
  86 |     await page.reload();
  87 |     await page.getByRole('tab', { name: '2. Score Content' }).click();
  88 |     await page.getByRole('combobox').click();
  89 |     await expect(page.getByRole('option', { name: 'Persistent Voice' })).toBeVisible();
  90 |   });
  91 | });
  92 | 
```