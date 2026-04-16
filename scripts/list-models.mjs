import { GoogleGenerativeAI } from "@google/generative-ai";
import * as dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

async function run() {
  if (!process.env.GEMINI_API_KEY) {
    console.error("Missing GEMINI_API_KEY in .env.local");
    return;
  }

  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  
  try {
    // Note: The JS SDK might not have a direct listModels on the genAI instance 
    // depending on the version, but we can try to fetch from the endpoint directly 
    // or check the documentation for the latest models.
    // However, common model names in 2026 for Flash 3 are often:
    // "gemini-2.0-flash" (if 3 is not yet out) or "gemini-2.0-flash-exp"
    
    console.log("Checking available models...");
    // Let's try to generate a tiny piece of content with a few likely candidates 
    // to see which one works.
    const candidates = ["gemini-2.0-flash", "gemini-1.5-flash", "gemini-pro"];
    
    for (const modelName of candidates) {
      try {
        const model = genAI.getGenerativeModel({ model: modelName });
        await model.generateContent("test");
        console.log(`✅ Model confirmed working: ${modelName}`);
      } catch (e) {
        console.log(`❌ Model failed: ${modelName}`);
      }
    }
  } catch (error) {
    console.error("Error listing models:", error);
  }
}

run();
