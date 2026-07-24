"use server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"

interface TrainingSource {
    id: string
    type: "file" | "text" | "qa"
    title: string
    content: string
    size: number
    metadata?: {
        filename?: string
        filetype?: string
        url?: string
        question?: string
        answer?: string
    }
}

export const onCurrentUser = async () => {
    const user = await auth()
    if (!user) return redirect('/get-started')
    return user
}

export const getUserPlan = async () => {
    const loggedInUser = await auth();
    if (!loggedInUser) return redirect('/get-started');

    const user = await prisma.user.findUnique({
        where: {
            id: loggedInUser.user?.id
        },
        select: {
            plan: true
        }
    });
    if (!user) {
        return { plan: "FREE" };
    }
    if (!["FREE", "PRO", "ENTERPRISE"].includes(user.plan)) {
        return { plan: "FREE" };
    }

    return user;
}


export const hasAgent = async () => {
    const user = await onCurrentUser()
    const agent = await prisma.agents.findFirst({
        where: {
            userId: user.user?.id
        },
        select: {
            id: true
        }
    })
    return !!agent
}

export const getSources = async (agentId: string): Promise<TrainingSource[]> => {
    const files = await prisma.file.findMany({
        where: { agentId },
    });

    const texts = await prisma.text.findMany({
        where: { agentId },
    });

    const qas = await prisma.qA.findMany({
        where: { agentId },
    });

    const sources: TrainingSource[] = [
        ...files.map((file) => ({
            id: file.id,
            type: "file" as const,
            title: file.text,
            content: file.text,
            size: file.size,
            // createdAt: file. ?? new Date(),
            metadata: {
                filename: file.text.substring(0, 20) + ".txt", // adjust as needed
            },
        })),
        ...texts.map((text) => ({
            id: text.id,
            type: "text" as const,
            title: text.content,
            content: text.content,
            size: text.size,
            // createdAt: text.createdAt ?? new Date(),
        })),
        ...qas.map((qa) => ({
            id: qa.id,
            type: "qa" as const,
            title: qa.qaData,
            content: qa.qaData,
            size: qa.size,
            // createdAt: qa.createdAt ?? new Date(),
            metadata: {
                question: qa.qaData.split("\n")[0],
                answer: qa.qaData.split("\n")[1],
            },
        })),
    ];

    return sources;
};

export const getChatLogs = async (agentId: string) => {
    const user = await onCurrentUser()
    const chats = await prisma.chats.findMany({
        where: { agentsId: agentId },
        orderBy: { createdAt: "asc" }, // order here is okay, grouping will take care of actual sorting
    });

    const grouped: Record<string, typeof chats> = {};
    chats.forEach((chat) => {
        if (!grouped[chat.chatId]) grouped[chat.chatId] = [];
        grouped[chat.chatId].push(chat);
    });

    // Map to logs and track latest timestamp per chat
    const logs = Object.entries(grouped)
        .map(([chatId, messages]) => {
            const lastMessage = messages[messages.length - 1]; // last in group is the latest
            return {
                id: chatId,
                messages: messages.map((msg) => ({
                    id: msg.id,
                    content: msg.message,
                    type: msg.role === "user" ? "user" : "assistant",
                })),
                timestamp: new Date(lastMessage.createdAt).toLocaleString(),
                updatedAt: new Date(lastMessage.createdAt), // for sorting
                preview: messages[0].message.slice(0, 30) + (messages[0].message.length > 30 ? "..." : ""),
            };
        })
        .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime()); // sort by most recent

    return logs;
};


export const getUsageMetrics = async () => {
    const user = await onCurrentUser()
    if (!user?.user?.id) {
        throw new Error("User not authenticated");
    }
    const usage = await prisma.user.findUnique({
        where: {
            id: user.user?.id
        },
        select: {
            credits: true,
            creditsUsed: true,
            plan: true
        }
    })
    return usage
}