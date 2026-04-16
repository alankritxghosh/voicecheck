import { scoreContent } from "@/lib/gemini/scorer";
import { getGeminiModel } from "@/lib/gemini/client";
import type { VoiceFingerprint } from "@/types/fingerprint";

jest.mock("@/lib/gemini/client", () => ({
  getGeminiModel: jest.fn(),
}));

describe("scoreContent", () => {
  const mockFingerprint: VoiceFingerprint = {
    id: "550e8400-e29b-41d4-a716-446655440000",
    name: "Test Voice",
    created_at: new Date().toISOString(),
    sample_count: 3,
    dimensions: {
      tone: { primary: "formal", distribution: { formal: 1 }, description: "Formal" },
      sentence_rhythm: { avg_length: 15, short_pct: 20, medium_pct: 60, long_pct: 20, description: "Balanced" },
      vocabulary_tier: { flesch_kincaid_grade: 10, latinate_ratio: 0.5, description: "Standard" },
      emotional_register: { primary: "informative", description: "Neutral" },
      structural_patterns: { avg_paragraph_length: 50, uses_lists: true, uses_rhetorical_questions: false, uses_direct_address: false, description: "Structured" },
      punctuation_personality: { em_dash_frequency: "occasional", oxford_comma: true, exclamation_tolerance: "rare", description: "Clean" },
      person_pov: { first_person_pct: 0.1, second_person_pct: 0.8, third_person_pct: 0.1, description: "Direct" },
      brand_lexicon: { preferred_terms: ["reliability"], avoided_terms: ["maybe"], description: "Confident" },
    },
    summary: "A professional voice.",
  };

  it("should parse valid Gemini score response", async () => {
    const mockScoreData = {
      score: 85,
      label: "good",
      verdict: "Content is mostly consistent.",
      dimensional_scores: {
        tone: 80,
        sentence_rhythm: 90,
        vocabulary_tier: 85,
        emotional_register: 85,
        structural_patterns: 80,
        punctuation_personality: 90,
        person_pov: 85,
        brand_lexicon: 85,
      },
      annotations: [
        {
          start_char: 10,
          end_char: 50,
          dimension: "tone",
          severity: "minor",
          explanation: "Slightly too informal here.",
        }
      ],
    };

    const mockResponse = {
      response: {
        text: () => JSON.stringify(mockScoreData),
      },
    };

    (getGeminiModel as jest.Mock).mockReturnValue({
      generateContent: jest.fn().mockResolvedValue(mockResponse),
    });

    const result = await scoreContent(mockFingerprint, "This is a test content that should be scored.");
    
    expect(result.score).toBe(85);
    expect(result.label).toBe("good");
    expect(result.annotations).toHaveLength(1);
    expect(result.content_word_count).toBeDefined();
  });
});
