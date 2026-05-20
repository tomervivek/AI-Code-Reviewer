import { GoogleGenerativeAI } from "@google/generative-ai";
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
if (!GEMINI_API_KEY) {
  throw new Error('Missing GEMINI_API_KEY environment variable. Set GEMINI_API_KEY before starting the server.');
}
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
});

export const reviewCode = async (code) => {
  const prompt = `
Review this code for:
- bugs
- performance
- security
- clean code

Code:
${code}
`;

  const result = await model.generateContent(prompt);

  return result.response.text();
};