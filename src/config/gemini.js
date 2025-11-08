import { GoogleGenerativeAI } from "@google/generative-ai";

// Load API key from environment
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// Initialize client
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

async function main() {
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    const response = await model.generateContent({
        contents: [
            {
                role: "user",
                parts: [{ text: "Explain how AI works in a few words" }],
            },
        ],
    });

    // Extract text
    console.log(response.response.candidates[0].content.parts[0].text);
}

main();
