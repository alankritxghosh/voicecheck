import { z } from "zod";

export const AnnotationSchema = z.object({
  start_char: z.number().int().min(0),
  end_char: z.number().int().min(0),
  dimension: z.enum([
    "tone", "sentence_rhythm", "vocabulary_tier", "emotional_register",
    "structural_patterns", "punctuation_personality", "person_pov", "brand_lexicon"
  ]),
  severity: z.enum(["minor", "moderate", "major"]),
  explanation: z.string().max(200),
});

export const ScoreResultSchema = z.object({
  score: z.number().int().min(0).max(100),
  label: z.enum(["excellent", "good", "fair", "poor", "off-brand"]),
  verdict: z.string().max(200),
  dimensional_scores: z.record(z.string(), z.number().int().min(0).max(100)),
  annotations: z.array(AnnotationSchema),
  scored_at: z.string().datetime(),
  fingerprint_id: z.string().uuid(),
  content_word_count: z.number().int(),
});

export type Annotation = z.infer<typeof AnnotationSchema>;
export type ScoreResult = z.infer<typeof ScoreResultSchema>;
