import { NextRequest, NextResponse } from "next/server";
import { buildFingerprint } from "@/lib/gemini/fingerprint";
import { z } from "zod";

const RequestSchema = z.object({
  name: z.string().min(1).max(80),
  samples: z.array(z.string().min(100)).min(3).max(15),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validated = RequestSchema.parse(body);
    
    const fingerprint = await buildFingerprint(validated.name, validated.samples);
    
    return NextResponse.json(fingerprint);
  } catch (error) {
    console.error("API error in /api/fingerprint:", error);
    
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
