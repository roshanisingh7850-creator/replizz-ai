import { GoogleGenAI } from "@google/genai";
import { createOpenRouter } from "@openrouter/ai-sdk-provider";
import { streamText } from "ai";
import { NextRequest } from "next/server";
import { Pinecone } from "@pinecone-database/pinecone";
import { buildContextFromMatches } from "@/lib/chunkText";
import { prisma } from "@/lib/prisma";

const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_API_KEY! });
const openrouter = createOpenRouter({ apiKey: process.env.OPENROUTER_API_KEY! });
const pinecone = new Pinecone({ apiKey: process.env.PINECONE_API_KEY! });
const index = pinecone.index(process.env.PINECONE_INDEX!);

export const maxDuration = 30;

export async function POST(req: NextRequest) {
    try {
        const { messages, chatId: providedChatId, agentId } = await req.json();
        const chatId = providedChatId;
        const userMessage = messages[messages.length - 1];
        const userQuery = userMessage.content;

        const agent = await prisma.agents.findUnique({
            where: {
                id: agentId
            },
            include: {
                User: true
            }
        });

        if (!agent) {
            return new Response("Agent not found", { status: 404 });
        }

        const user = agent.User;

        if (user && user.creditsUsed >= user.credits) {
            return Response.json(
                { type: "OUT_OF_CREDITS", message: "This website is out of credits." },
                { status: 403 }
            );
        }

        await prisma.chats.create({
            data: {
                chatId,
                role: "user",
                message: userQuery,
                agentsId: agentId,
            },
        });

        // Get embeddings
        const embeddingResponse = await ai.models.embedContent({
            model: "gemini-embedding-001",
            contents: userQuery,
            config: {
                taskType: "SEMANTIC_SIMILARITY",
                outputDimensionality: 1536,
            },
        });

        const queryEmbedding = embeddingResponse.embeddings?.[0]?.values;
        if (!queryEmbedding || !Array.isArray(queryEmbedding)) {
            throw new Error("❌ Failed to embed user query.");
        }

        const searchResult = await index.query({
            topK: 3,
            vector: queryEmbedding,
            includeMetadata: true,
            filter: {
                agentId: agentId,
            },
        });

        const contextText = buildContextFromMatches(searchResult.matches || [], {
            maxTokens: 500,
            minScore: 0.7,
            maxChunks: 3,
        });

        // Start streaming immediately - don't await
        const response = ai.models.generateContentStream({
            model: "gemini-2.5-flash",
            contents: [
                {
                    role: "user",
                    parts: [
                        {
                            text: `You are Replizz AI, an intelligent assistant trained on the specific data provided by this business. Use the following knowledge base if relevant to answer queries accurately. Always aim to assist users concisely, generate leads, and move the conversation towards potential sales or enquiries. If the user's question is outside the provided knowledge base or business context, respond with: 'Sorry, this is not within my scope to answer.'`,
                        },
                    ],
                },
                {
                    role: "user",
                    parts: [{ text: `Knowledge base:\n${contextText}` }],
                },
                ...messages.map((m: any) => ({
                    role: m.role === "assistant" ? "model" : "user",
                    parts: [{ text: m.content }],
                })),
            ],
        });

        let finalText = "";
        const encoder = new TextEncoder();

        // Create TransformStream for better streaming control
        const transformStream = new TransformStream({
            async transform(chunk, controller) {
                controller.enqueue(chunk);
            },
        });

        const writer = transformStream.writable.getWriter();

        // Process stream in background
        (async () => {
            try {
                const stream = await response;
                for await (const chunk of stream) {
                    if (chunk.text) {
                        finalText += chunk.text;
                        await writer.write(encoder.encode(chunk.text));
                    }
                }

                // Save to DB after completion
                await prisma.chats.create({
                    data: {
                        chatId,
                        role: "assistant",
                        message: finalText,
                        agentsId: agentId,
                    },
                });

                if (user) {
                    await prisma.user.update({
                        where: { id: user.id },
                        data: { creditsUsed: { increment: 1 } },
                    });
                }

                await writer.close();
            } catch (error) {
                console.error("Stream error:", error);
                await writer.abort(error);
            }
        })();

        // Return immediately with the readable side of the stream
        return new Response(transformStream.readable, {
            headers: {
                'Content-Type': 'text/plain; charset=utf-8',
                'Transfer-Encoding': 'chunked',
            },
        });

    } catch (error) {
        console.error("Request error:", error);
        return new Response("Internal server error", { status: 500 });
    }
}

export async function GET(req: NextRequest) {
    const { searchParams } = new URL(req.url);
    const chatId = searchParams.get("chatId");

    if (!chatId) {
        return new Response("Missing chatId", { status: 400 });
    }

    const messages = await prisma.chats.findMany({
        where: { chatId },
        orderBy: { createdAt: "asc" },
        select: {
            id: true,
            role: true,
            message: true,
        },
    });

    const formattedMessages = messages.map((m) => ({
        id: m.id,
        role: m.role,
        content: m.message,
    }));

    return Response.json(formattedMessages);
}