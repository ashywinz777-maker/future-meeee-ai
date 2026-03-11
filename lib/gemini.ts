// lib/gemini.ts — Gemini AI client utilities
// Use process.env for the API key to avoid hardcoding issues and allow user override
const API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY || "AIzaSyDVDW0Jnv8CgBkBeuDM05gINbiUPN7uTHc";
// Discovered that for this specific key, the only working model is gemini-2.5-flash
const DEFAULT_MODEL = "gemini-2.5-flash";

// Helper for fetch
async function geminiFetch(endpoint: string, body: any) {
    const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${endpoint}:generateContent?key=${API_KEY}`,
        {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
        }
    );

    if (!res.ok) {
        const err = await res.json();
        console.error("Gemini API Error details:", JSON.stringify(err, null, 2));
        throw new Error(err.error?.message || "Gemini API failure");
    }

    return await res.json();
}

// Text generation
export async function generateText(prompt: string): Promise<string> {
    try {
        const data = await geminiFetch(DEFAULT_MODEL, {
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { temperature: 0.7, maxOutputTokens: 1024 },
        });
        return data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "Unable to generate response.";
    } catch (error) {
        console.error("generateText failed:", error);
        return "The AI service is temporarily unavailable. Check console for error details.";
    }
}

// Vision — analyze image (base64)
export async function analyzeImage(base64Image: string, mimeType: string, prompt: string): Promise<string> {
    try {
        const data = await geminiFetch(DEFAULT_MODEL, {
            contents: [
                {
                    parts: [
                        { text: prompt },
                        { inline_data: { mime_type: mimeType, data: base64Image } },
                    ],
                },
            ],
            generationConfig: { temperature: 0.4, maxOutputTokens: 2048 },
        });
        return data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "Unable to analyze image.";
    } catch (error) {
        console.error("analyzeImage failed:", error);
        return "Image analysis failed with Gemini 2.5. Verify file format or API key permissions.";
    }
}

// Chat conversation
export async function chatWithAI(messages: { role: string; content: string }[]): Promise<string> {
    try {
        const contents = messages.map((m) => ({
            role: m.role === "user" ? "user" : "model",
            parts: [{ text: m.content }],
        }));

        const data = await geminiFetch(DEFAULT_MODEL, {
            contents,
            systemInstruction: {
                parts: [{
                    text: `You are FutureMe AI Life Coach — an empathetic, data-driven AI that analyzes users' health, financial, and career habits to give precise, actionable advice. 
            You speak like a trusted personal mentor who has deep knowledge of behavioral science, nutrition, finance, and career growth.
            Always reference specific data patterns in your advice and be concise but insightful. 
            Use encouraging but honest language. Format responses with clear points when appropriate.`
                }]
            },
            generationConfig: { temperature: 0.8, maxOutputTokens: 1500 },
        });
        return data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "Unable to respond.";
    } catch (error) {
        console.error("chatWithAI failed:", error);
        return "I'm having trouble connecting to my neural network. Please check your connection and API key.";
    }
}
