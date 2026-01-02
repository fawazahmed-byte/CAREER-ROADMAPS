import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const { prompt } = await req.json();
        const apiKey = process.env.GEMINI_API_KEY;

        // Debug Logging
        console.log("--- API DEBUG START ---");
        console.log("API Key Status:", apiKey ? "Present" : "Missing");
        if (apiKey) {
            console.log("API Key Length:", apiKey.length);
            console.log("API Key Start:", apiKey.substring(0, 4));
            console.log("API Key End:", apiKey.substring(apiKey.length - 4));
        }
        console.log("Received Prompt:", prompt?.substring(0, 50) + "...");

        if (!apiKey) {
            console.error("Error: GEMINI_API_KEY is missing in .env.local");
            return NextResponse.json(
                { error: "Gemini API Key not found. Please add it to .env.local" },
                { status: 500 }
            );
        }

        const genAI = new GoogleGenerativeAI(apiKey);
        // Using gemini-pro as it is the standard model
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        console.log("Gemini Response Generated Successfully");
        console.log("--- API DEBUG END ---");
        return NextResponse.json({ text });
    } catch (error: any) {
        console.error("--- GEMINI API ERROR ---");
        console.error("Error Name:", error.name);
        console.error("Error Message:", error.message);
        if (error.status) console.error("Error Status:", error.status);
        if (error.statusText) console.error("Error StatusText:", error.statusText);
        // Log the full error details if available
        if (error.errorDetails) console.error("Error Details:", JSON.stringify(error.errorDetails, null, 2));

        return NextResponse.json(
            { error: error.message || "Failed to generate content. Please try again." },
            { status: 500 }
        );
    }
}
