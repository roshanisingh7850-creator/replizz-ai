"use server"
import { GoogleGenAI } from '@google/genai';
import { prisma } from "@/lib/prisma";
import { getUserPlan, onCurrentUser } from "../user/queries"
import cuid from 'cuid';
import { hash } from "ohash";
import { Pinecone } from '@pinecone-database/pinecone';
import { chunkText } from '@/lib/chunkText';
import { redirect } from 'next/navigation';

type createAgentProps = {
    name: string;
    url: string;
}

const ai = new GoogleGenAI({
    apiKey: process.env.AIzaSyDz5MIGoSUn2rmlTtp3ih52_OYJWhRUrXY
});

interface TrainingSource {
    id: string;
    type: "file" | "text" | "qa";
    title: string;
    content: string;
    size: number;
    metadata?: {
        filename?: string;
        filetype?: string;
        url?: string;
        question?: string;
        answer?: string;
    };
}

export const createAgent = async (input: createAgentProps) => {
    const user = await onCurrentUser();

    if (!user.user?.id) {
        throw new Error("User ID is missing");
    }

    const { name, url } = input;

    // Get current user's plan
    const planInfo = await getUserPlan();
    const plan = planInfo?.plan || "FREE";

    // Determine agent limit
    const limits: Record<string, number> = {
        FREE: 1,
        PRO: 3,
        ENTERPRISE: 5,
    };

    const agentLimit = limits[plan] ?? 1;

    // Count existing agents
    const existingAgentsCount = await prisma.agents.count({
        where: {
            userId: user.user.id,
        },
    });

    if (existingAgentsCount >= agentLimit) {
        throw new Error(
            `You have reached your agent limit for the ${plan} plan. Please upgrade your plan to add more agents.`
        );
    }

    const newAgent = await prisma.agents.create({
        data: {
            userId: user.user.id,
            name,
            url,
        },
    });

    return newAgent;
};


export const getAgents = async () => {
    const user = await onCurrentUser()
    const agent = prisma.agents.findMany({
        where: {
            userId: user.user?.id
        },
        select: {
            id: true,
            name: true,
            image: true,
            url: true
        }
    })
    return agent
}

export const getAgentbyId = async (agentId: string) => {
    const agent = prisma.agents.findUnique({
        where: {
            id: agentId
        },
        select: {
            id: true,
            name: true,
            image: true,
            url: true
        }
    })
    return agent
}

export const getUserPlanByAgentId = async (agentId: string) => {
    const agent = await prisma.agents.findUnique({
        where: { id: agentId },
        include: {
            User: {
                select: {
                    id: true,
                    plan: true,
                },
            },
        },
    });

    if (!agent || !agent.User) {
        return null; // agent not found or not linked to any user
    }

    return {
        userId: agent.User.id,
        plan: agent.User.plan,
    };
};

export const updateAgentImage = async (agentId: string, url: string) => {
    const user = await onCurrentUser();
    if (!user) return null;

    const updated = await prisma.agents.updateMany({
        where: {
            id: agentId,
            userId: user.user?.id,
        },
        data: {
            image: url,
        },
    });

    return updated.count > 0; // true if update succeeded
};

const pinecone = new Pinecone({
    apiKey: process.env.PINECONE_API_KEY!,
});
const index = pinecone.index(process.env.PINECONE_INDEX!);

const MAX_TOKENS = 500;

export const trainAgent = async (agentId: string, trainings: TrainingSource[]) => {
    const newChunks: string[] = [];

    // Step 1: Store minimal data in DB, collect full content for vector DB
    for (const training of trainings) {
        if (training.type === "file") {
            const fileName = training.title || "Unnamed File";
            await prisma.file.create({ data: { text: fileName, agentId, size: training.size } });
            newChunks.push(training.content || "");
        } else if (training.type === "text") {
            const title = training.title || "Untitled Text";
            await prisma.text.create({ data: { content: title, agentId, size: training.size } });
            newChunks.push(training.content);
        } else if (training.type === "qa") {
            const question = training.metadata?.question || training.content.split("Q:")[1]?.split("A:")[0]?.trim();
            await prisma.qA.create({ data: { qaData: question, agentId, size: training.size } });
            newChunks.push(training.content);
        } else {
            throw new Error("Unsupported training type");
        }
    }

    // Step 2: Embed and upsert into Pinecone
    for (const content of newChunks) {
        if (!content?.trim()) continue;

        const chunks = await chunkText(content, MAX_TOKENS);

        for (const chunk of chunks) {
            const embeddingResponse = await ai.models.embedContent({
                model: "gemini-embedding-001",
                contents: chunk,
                config: {
                    taskType: "SEMANTIC_SIMILARITY",
                    outputDimensionality: 1536,
                },
            });

            const embedding = embeddingResponse.embeddings?.[0]?.values;
            if (!embedding || !Array.isArray(embedding)) {
                throw new Error("Failed to generate embedding.");
            }

            await index.upsert([
                {
                    id: cuid(),
                    values: embedding,
                    metadata: {
                        content:chunk,
                        agentId:agentId
                    },
                },
            ]);
        }
    }

    return {
        message: "Agent training complete with no deduplication and slim DB storage.",
    };
};

export const deleteSource = async (id: string, type: "file" | "text" | "qa") => {
    if (type === "file") {
        await prisma.file.delete({
            where: { id }
        });
    } else if (type === "text") {
        await prisma.text.delete({
            where: { id }
        });
    } else if (type === "qa") {
        await prisma.qA.delete({
            where: { id }
        });
    } else {
        throw new Error("Unsupported source type");
    }

    return { message: "Source deleted successfully" };
}
