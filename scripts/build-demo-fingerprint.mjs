import { GoogleGenerativeAI } from "@google/generative-ai";
import * as dotenv from "dotenv";
import fs from "fs";
import { v4 as uuidv4 } from "uuid";

dotenv.config({ path: ".env.local" });

const FINGERPRINT_SYSTEM_PROMPT = `
You are an expert brand voice analyst. Analyze the provided content samples and return a voice fingerprint as a JSON object.

You MUST return ONLY a raw JSON object. No markdown, no code blocks, no explanation. The JSON must have EXACTLY this structure with EXACTLY these key names:

{
  "dimensions": {
    "tone": {
      "primary": "one of: formal | conversational | technical | playful",
      "distribution": { "formal": 0.0, "conversational": 0.0, "technical": 0.0, "playful": 0.0 },
      "description": "one sentence description"
    },
    "sentence_rhythm": {
      "avg_length": 0,
      "short_pct": 0.0,
      "medium_pct": 0.0,
      "long_pct": 0.0,
      "description": "one sentence description"
    },
    "vocabulary_tier": {
      "flesch_kincaid_grade": 0.0,
      "latinate_ratio": 0.0,
      "description": "one sentence description"
    },
    "emotional_register": {
      "primary": "one of: aspirational | informative | urgent | empathetic | authoritative",
      "secondary": "optional string or null",
      "description": "one sentence description"
    },
    "structural_patterns": {
      "avg_paragraph_length": 0,
      "uses_lists": true,
      "uses_rhetorical_questions": false,
      "uses_direct_address": false,
      "description": "one sentence description"
    },
    "punctuation_personality": {
      "em_dash_frequency": "one of: rare | occasional | frequent",
      "oxford_comma": true,
      "exclamation_tolerance": "one of: none | rare | moderate | frequent",
      "description": "one sentence description"
    },
    "person_pov": {
      "first_person_pct": 0.0,
      "second_person_pct": 0.0,
      "third_person_pct": 0.0,
      "description": "one sentence description"
    },
    "brand_lexicon": {
      "preferred_terms": ["term1", "term2"],
      "avoided_terms": [],
      "description": "one sentence description"
    }
  },
  "summary": "2-3 sentence overview of the brand voice here."
}

Replace all placeholder values with your actual analysis. Do not add or remove any keys.
`;

const STRIPE_CORPUS = [
  "Stripe is a financial infrastructure platform for businesses. Millions of companies—from the world’s largest enterprises to the most ambitious startups—use Stripe to accept payments, grow their revenue, and accelerate new business opportunities.",
  "We help businesses of every size—from new startups to public companies—accept payments and manage their businesses online. Stripe has always been a developer-first company. We build tools that make it easy for developers to integrate payments into their applications.",
  "Our mission is to increase the GDP of the internet. We build infrastructure that allows businesses to transact online as easily as they do in the physical world. This requires a focus on reliability, security, and scalability.",
  "Financial systems are complex, but Stripe makes them simple. By providing a unified API for payments, billing, and payouts, we enable companies to scale globally without the overhead of managing multiple financial institutions.",
  "Stripe's infrastructure is built for high availability and low latency. We process hundreds of billions of dollars each year for millions of users across the globe. Our platform is designed to be the backbone of modern commerce.",
  "We are constantly innovating to provide the best possible experience for our users. From machine learning-based fraud detection to automated tax compliance, Stripe's tools are designed to solve the hardest problems in online business.",
  "The internet economy is still in its early stages. At Stripe, we are building the tools and services that will power the next generation of online businesses. Our goal is to make it as easy as possible for anyone, anywhere, to start and grow a business.",
  "Security is at the core of everything we do at Stripe. We are a PCI Level 1 Service Provider and use the most advanced encryption and security protocols to protect our users' data and transactions.",
  "Stripe is more than just a payment processor. We provide a comprehensive suite of financial services, including banking-as-a-service, corporate cards, and business financing, all accessible through a single integration.",
  "Our team at Stripe is dedicated to building the future of financial infrastructure. We are engineers, designers, and thinkers who are passionate about making the internet more accessible and productive for everyone."
];

async function run() {
  if (!process.env.GEMINI_API_KEY) {
    console.error("Missing GEMINI_API_KEY in .env.local");
    return;
  }

  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  const model = genAI.getGenerativeModel({ 
    model: "gemini-3-flash-preview",
    generationConfig: {
      temperature: 0.2,
      responseMimeType: "application/json",
    }
  });

  console.log("Building canonical demo fingerprint with 10 samples...");
  
  const prompt = `
Samples to analyze:
${STRIPE_CORPUS.map((s, i) => `--- SAMPLE ${i + 1} ---\n${s}`).join("\n\n")}

Analyze these samples and return the voice fingerprint in the specified JSON format.
`;

  try {
    const result = await model.generateContent([
      { text: FINGERPRINT_SYSTEM_PROMPT },
      { text: prompt }
    ]);

    const response = result.response;
    let text = response.text();
    
    const cleaned = text
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/\s*```$/, '')
      .trim();
    
    const json = JSON.parse(cleaned);
    
    const fingerprintData = {
      id: uuidv4(),
      name: "Stripe Demo Voice",
      created_at: new Date().toISOString(),
      sample_count: STRIPE_CORPUS.length,
      ...json
    };
    
    fs.writeFileSync("demo-fingerprint.json", JSON.stringify(fingerprintData, null, 2));
    console.log("✅ demo-fingerprint.json created successfully in the root.");
    console.log("Summary:", fingerprintData.summary);
    console.log("Grade Level:", fingerprintData.dimensions.vocabulary_tier.flesch_kincaid_grade);
  } catch (error) {
    console.error("Failed to build demo fingerprint:", error);
  }
}

run();
