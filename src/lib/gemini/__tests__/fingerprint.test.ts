import { buildFingerprint } from "@/lib/gemini/fingerprint";
import { getGeminiModel } from "@/lib/gemini/client";

jest.mock("@/lib/gemini/client", () => ({
  getGeminiModel: jest.fn(),
}));

    jest.mock("uuid", () => ({
  v4: jest.fn(() => "550e8400-e29b-41d4-a716-446655440000"),
}));

describe("buildFingerprint", () => {
  it("should parse valid Gemini JSON response into VoiceFingerprint", async () => {
    const mockFingerprintData = {
      dimensions: {
        tone: { primary: "formal", distribution: { formal: 1 }, description: "Formal tone" },
        sentence_rhythm: { avg_length: 15, short_pct: 20, medium_pct: 60, long_pct: 20, description: "Balanced" },
        vocabulary_tier: { flesch_kincaid_grade: 10, latinate_ratio: 0.5, description: "Standard" },
        emotional_register: { primary: "informative", description: "Neutral" },
        structural_patterns: { avg_paragraph_length: 50, uses_lists: true, uses_rhetorical_questions: false, uses_direct_address: false, description: "Structured" },
        punctuation_personality: { em_dash_frequency: "occasional", oxford_comma: true, exclamation_tolerance: "rare", description: "Clean" },
        person_pov: { first_person_pct: 0.1, second_person_pct: 0.8, third_person_pct: 0.1, description: "Direct" },
        brand_lexicon: { preferred_terms: ["reliability"], avoided_terms: ["maybe"], description: "Confident" },
      },
      summary: "A professional and direct voice.",
    };

    const mockResponse = {
      response: {
        text: () => JSON.stringify(mockFingerprintData),
      },
    };

    (getGeminiModel as jest.Mock).mockReturnValue({
      generateContent: jest.fn().mockResolvedValue(mockResponse),
    });

    const samples = [
      "Sample 1 content that is long enough...".repeat(20),
      "Sample 2 content that is long enough...".repeat(20),
      "Sample 3 content that is long enough...".repeat(20),
    ];
    const result = await buildFingerprint("Test Voice", samples);
    
    expect(result.name).toBe("Test Voice");
    expect(result.dimensions.tone.primary).toBe("formal");
    expect(result.id).toBeDefined();
    expect(result.created_at).toBeDefined();
  });

  it("should throw error on malformed JSON", async () => {
    (getGeminiModel as jest.Mock).mockReturnValue({
      generateContent: jest.fn().mockResolvedValue({
        response: { text: () => "invalid json" }
      }),
    });

    await expect(buildFingerprint("Test Voice", ["Sample 1 content...".repeat(20)]))
      .rejects.toThrow("Fingerprint analysis failed");
  });
});
