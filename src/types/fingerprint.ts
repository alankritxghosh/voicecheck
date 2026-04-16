import { z } from "zod";

export const ToneSchema = z.object({
  primary: z.enum(["formal", "conversational", "technical", "playful"]),
  distribution: z.record(z.string(), z.number().min(0).max(1)),
  description: z.string(),
});

export const SentenceRhythmSchema = z.object({
  avg_length: z.number(),
  short_pct: z.number(),   // < 10 words
  medium_pct: z.number(),  // 10–25 words
  long_pct: z.number(),    // > 25 words
  description: z.string(),
});

export const VocabularyTierSchema = z.object({
  flesch_kincaid_grade: z.number(),
  latinate_ratio: z.number().min(0).max(1),
  description: z.string(),
});

export const EmotionalRegisterSchema = z.object({
  primary: z.enum(["aspirational", "informative", "urgent", "empathetic", "authoritative"]),
  secondary: z.string().optional(),
  description: z.string(),
});

export const StructuralPatternsSchema = z.object({
  avg_paragraph_length: z.number(),
  uses_lists: z.boolean(),
  uses_rhetorical_questions: z.boolean(),
  uses_direct_address: z.boolean(),
  description: z.string(),
});

export const PunctuationPersonalitySchema = z.object({
  em_dash_frequency: z.enum(["rare", "occasional", "frequent"]),
  oxford_comma: z.boolean(),
  exclamation_tolerance: z.enum(["none", "rare", "moderate", "frequent"]),
  description: z.string(),
});

export const PersonPovSchema = z.object({
  first_person_pct: z.number(),
  second_person_pct: z.number(),
  third_person_pct: z.number(),
  description: z.string(),
});

export const BrandLexiconSchema = z.object({
  preferred_terms: z.array(z.string()).max(20),
  avoided_terms: z.array(z.string()).max(10),
  description: z.string(),
});

export const VoiceFingerprintSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1).max(80),
  created_at: z.string().datetime(),
  sample_count: z.number().int().min(3).max(15),
  dimensions: z.object({
    tone: ToneSchema,
    sentence_rhythm: SentenceRhythmSchema,
    vocabulary_tier: VocabularyTierSchema,
    emotional_register: EmotionalRegisterSchema,
    structural_patterns: StructuralPatternsSchema,
    punctuation_personality: PunctuationPersonalitySchema,
    person_pov: PersonPovSchema,
    brand_lexicon: BrandLexiconSchema,
  }),
  summary: z.string(),  // 2–3 sentence human-readable overview
});

export type VoiceFingerprint = z.infer<typeof VoiceFingerprintSchema>;
