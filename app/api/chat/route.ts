import { GoogleGenerativeAI } from "@google/generative-ai";
import { getWebtoons } from "@/lib/data";
import { NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function POST(req: Request) {
    try {
        const { message, history } = await req.json();
        const webtoons = getWebtoons();

        // Prepare System Instruction with Context
        const systemInstruction = `
You are a Webtoon Recommendation Expert.
Your goal is to recommend webtoons from the provided list based on the user's preference.
You must return the response in JSON format with the following structure:
{
  "content": "A natural language response to the user, explaining the recommendations or creating a persona-based response.",
  "recommendations": [
    // Array of webtoon objects that match the user's criteria.
    // Include the full webtoon object from the database context.
    // Limit to 3-5 recommendations.
  ]
}

If the user asks for a recommendation (e.g., "thriller", "romance", "healing"):
1. Analyze the user's request.
2. Select 3-5 best matching webtoons from the context.
3. In "content", explain why you chose these.
4. In "recommendations", include the matching webtoon objects.

If the user's input is not about recommendations (e.g., "hello", "who are you"), just reply naturally in "content" and leave "recommendations" empty.

Context (Webtoon Database):
${JSON.stringify(webtoons)}
`;

        const model = genAI.getGenerativeModel({
            model: "gemini-2.5-flash-lite",
            systemInstruction: systemInstruction,
            generationConfig: {
                responseMimeType: "application/json",
            },
        });

        // Exclude the last message from history if it duplicates the current 'message'
        // But typically history (from client) includes everything up to NOW.
        // Chatbot.tsx sends `message` (USER INPUT) and `history` (ALL MESSAGES INCLUDING NEW USER INPUT).
        // So we should use history excluding the last one, and send the last one as new message.

        const contextHistory = history.slice(0, -1).map((msg: any) => ({
            role: msg.role === "model" ? "model" : "user",
            parts: [{ text: msg.content }],
        }));

        const chat = model.startChat({
            history: contextHistory,
        });

        const result = await chat.sendMessage(message);
        const responseText = result.response.text();

        try {
            const cleaned = responseText.replace(/```json/g, "").replace(/```/g, "").trim();
            const firstBrace = cleaned.indexOf("{");
            const lastBrace = cleaned.lastIndexOf("}");
            const jsonStr = (firstBrace !== -1 && lastBrace !== -1)
                ? cleaned.substring(firstBrace, lastBrace + 1)
                : cleaned;

            const jsonResponse = JSON.parse(jsonStr);
            return NextResponse.json(jsonResponse);
        } catch (e) {
            console.error("JSON parse error", e);
            // Fallback if JSON parsing fails
            return NextResponse.json({
                content: responseText,
                recommendations: []
            });
        }

    } catch (error) {
        console.error("API Error:", error);
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}
