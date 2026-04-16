import { NextRequest, NextResponse } from "next/server";
import { scoreContent } from "@/lib/gemini/scorer";
import { VoiceFingerprintSchema } from "@/types/fingerprint";
import { z } from "zod";

const RequestSchema = z.object({
  fingerprint: VoiceFingerprintSchema,
  content: z.string().min(1).max(25000), // Max ~5000 words * 5 chars/word
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validated = RequestSchema.parse(body);
    
    const scoreResult = await scoreContent(validated.fingerprint, validated.content);
    
    return NextResponse.json(scoreResult);
  } catch (error) {
    console.error("API error in /api/score:", error);
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Validation failed", details: error.issues },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Internal Server Error" },
      { status: 500 }
    );
  }
}
