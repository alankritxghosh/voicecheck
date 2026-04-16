import { test, expect } from '@playwright/test';

// Fixtures (repeated to ensure > 100 words)
const STRIPE_CORPUS = [
  "Stripe is a financial infrastructure platform for businesses. Millions of companies—from the world’s largest enterprises to the most ambitious startups—use Stripe to accept payments, grow their revenue, and accelerate new business opportunities. ".repeat(5),
  "We help businesses of every size—from new startups to public companies—accept payments and manage their businesses online. Stripe has always been a developer-first company. We build tools that make it easy for developers to integrate payments into their applications. ".repeat(5),
  "Our mission is to increase the GDP of the internet. We build infrastructure that allows businesses to transact online as easily as they do in the physical world. This requires a focus on reliability, security, and scalability. ".repeat(5),
];

const OFF_BRAND_SAMPLE = "OMG you guys! 🚀 Stripe is literally so aesthetic and cool! If you wanna get those gains and stack that bread, you gotta use Stripe. It's giving main character energy fr fr. No cap, this is the best way to get paid. Periodt. 💅✨";

test.describe('VoiceCheck E2E Suite', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000');
    // Ensure page is ready
    await expect(page.getByText('Define your brand voice')).toBeVisible();
  });

  test('E2E-01: Happy path: build fingerprint', async ({ page }) => {
    await page.getByPlaceholder('e.g. Product Blog Voice').fill('Stripe Blog Voice');
    
    const textareas = await page.locator('textarea').all();
    for (let i = 0; i < 3; i++) {
      await textareas[i].fill(STRIPE_CORPUS[i]);
    }
    
    await page.getByRole('button', { name: 'Build Voice Fingerprint' }).click();
    
    // Check loading state
    await expect(page.getByText('Reading your samples...').or(page.getByText('Building fingerprint...'))).toBeVisible();
    
    // Check result card (wait up to 60s for Gemini)
    await expect(page.locator('h4', { hasText: 'Summary' })).toBeVisible({ timeout: 60000 });
    await expect(page.getByText('Stripe Blog Voice')).toBeVisible();
  });

  test('E2E-02/03/04: Happy path: score content and annotations', async ({ page }) => {
    test.setTimeout(90000); // Extended timeout for double Gemini call

    // 1. Build fingerprint first
    await page.getByPlaceholder('e.g. Product Blog Voice').fill('Stripe Test');
    const textareas = await page.locator('textarea').all();
    for (let i = 0; i < 3; i++) {
      await textareas[i].fill(STRIPE_CORPUS[i]);
    }
    await page.getByRole('button', { name: 'Build Voice Fingerprint' }).click();
    await expect(page.locator('h4', { hasText: 'Summary' })).toBeVisible({ timeout: 60000 });

    // 2. Go to Scorer tab
    await page.getByRole('tab', { name: '2. Score Content' }).click();
    
    // 3. Select fingerprint
    await page.getByRole('combobox').click();
    await page.getByRole('option', { name: 'Stripe Test' }).click();

    // 4. Paste off-brand content
    await page.getByPlaceholder('Paste the content you want to score here...').fill(OFF_BRAND_SAMPLE);
    await page.getByRole('button', { name: 'Score This Content' }).click();

    // 5. Check score (should be low)
    const scoreElement = page.locator('.text-6xl');
    await expect(scoreElement).toBeVisible({ timeout: 30000 });
    const scoreText = await scoreElement.innerText();
    const score = parseInt(scoreText);
    expect(score).toBeLessThan(75); // OFF_BRAND_SAMPLE should be clearly non-excellent

    // 6. Check annotations
    await expect(page.locator('mark')).not.toHaveCount(0);
  });

  test('E2E-12: Word count guard — sample too short', async ({ page }) => {
    await page.locator('textarea').first().fill("Too short sample");
    await expect(page.getByText('words (min 100)').first()).toBeVisible();
    await expect(page.getByRole('button', { name: 'Build Voice Fingerprint' })).toBeDisabled();
  });

  test('E2E-07: Fingerprint persists after reload', async ({ page }) => {
    await page.getByPlaceholder('e.g. Product Blog Voice').fill('Persistent Voice');
    const textareas = await page.locator('textarea').all();
    for (let i = 0; i < 3; i++) {
      await textareas[i].fill(STRIPE_CORPUS[i]);
    }
    await page.getByRole('button', { name: 'Build Voice Fingerprint' }).click();
    await expect(page.locator('h4', { hasText: 'Summary' })).toBeVisible({ timeout: 60000 });

    await page.reload();
    await page.getByRole('tab', { name: '2. Score Content' }).click();
    await page.getByRole('combobox').click();
    await expect(page.getByRole('option', { name: 'Persistent Voice' })).toBeVisible();
  });
});
