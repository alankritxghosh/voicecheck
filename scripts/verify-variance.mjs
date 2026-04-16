import { buildFingerprint } from "../src/lib/gemini/fingerprint.js";
import { scoreContent } from "../src/lib/gemini/scorer.js";
import * as dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

// We need to handle TS files as JS if we use node directly on them after build, 
// but here I'll try to use a simpler approach or just use the compiled output.
// Actually, since I am in a dev environment, I'll use ts-node correctly.
