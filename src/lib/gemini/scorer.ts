import { getGeminiModel } from "./client";
import { SCORING_SYSTEM_PROMPT } from "./prompts";
import { ScoreResultSchema, type ScoreResult } from "@/types/score";
import type { VoiceFingerprint } from "@/types/fingerprint";

export async function scoreContent(
  fingerprint: VoiceFingerprint,
  content: string
): Promise<ScoreResult> {
  const model = getGeminiModel();
  
  const prompt = `
FINGERPRINT:
${JSON.stringify(fingerprint, null, 2)}

CONTENT TO SCORE:
${content}

Score this content against the fingerprint and return the result in the specified JSON format.
`;

  const result = await model.generateContent([
    { text: SCORING_SYSTEM_PROMPT },
    { text: prompt }
  ]);

  const response = result.response;
  const text = response.text();
  
  try {
    const cleaned = text
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/\s*```$/, '')
      .trim();
    
    const json = JSON.parse(cleaned);
    
    // Calculate word count
    const wordCount = content.trim().split(/\s+/).length;
    
    // Add metadata
    const scoreData = {
      ...json,
      scored_at: new Date().toISOString(),
      fingerprint_id: fingerprint.id,
      content_word_count: wordCount,
    };

    // Fix 3: Score clamping
    scoreData.score = Math.min(100, Math.max(0, Math.round(scoreData.score)));
    if (scoreData.dimensional_scores) {
      Object.keys(scoreData.dimensional_scores).forEach(key => {
        scoreData.dimensional_scores[key] = Math.min(100, Math.max(0, 
          Math.round(scoreData.dimensional_scores[key])));
      });
    }
    
    // Sort annotations by start_char as per PRD
    if (scoreData.annotations) {
      scoreData.annotations.sort((a: any, b: any) => a.start_char - b.start_char);
    }
    
    return ScoreResultSchema.parse(scoreData);
  } catch (error) {
    console.error("Failed to parse score result from Gemini:", error);
    if (error instanceof Error) {
      throw new Error(`Scoring failed: ${error.message}`);
    }
    throw new Error("Scoring failed due to an unknown error");
  }
}
