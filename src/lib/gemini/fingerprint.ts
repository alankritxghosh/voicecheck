import { getGeminiModel } from "./client";
import { FINGERPRINT_SYSTEM_PROMPT } from "./prompts";
import { VoiceFingerprintSchema, type VoiceFingerprint } from "@/types/fingerprint";
import { v4 as uuidv4 } from "uuid";

export async function buildFingerprint(
  name: string,
  samples: string[]
): Promise<VoiceFingerprint> {
  const model = getGeminiModel();
  
  const prompt = `
Samples to analyze:
${samples.map((s, i) => `--- SAMPLE ${i + 1} ---\n${s}`).join("\n\n")}

Analyze these samples and return the voice fingerprint in the specified JSON format.
`;

  const result = await model.generateContent([
    { text: FINGERPRINT_SYSTEM_PROMPT },
    { text: prompt }
  ]);

  const response = result.response;
  const text = response.text();
  
  console.log("RAW GEMINI RESPONSE (First 500 chars):", text.substring(0, 500));
  
  try {
    const cleaned = text
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/\s*```$/, '')
      .trim();
    
    const json = JSON.parse(cleaned);
    
    // Add metadata
    const fingerprintData = {
      id: uuidv4(),
      name,
      created_at: new Date().toISOString(),
      sample_count: samples.length,
      ...json
    };
    
    return VoiceFingerprintSchema.parse(fingerprintData);
  } catch (error) {
    console.error("Failed to parse fingerprint from Gemini:", error);
    if (error instanceof Error) {
      throw new Error(`Fingerprint analysis failed: ${error.message}`);
    }
    throw new Error("Fingerprint analysis failed due to an unknown error");
  }
}
