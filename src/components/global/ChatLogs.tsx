"use client"

import { useEffect, useState } from "react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useParams } from "next/navigation"
import { getChatLogs } from "@/actions/user/queries"
import { formatMarkdown } from "@/lib/utils"

interface ChatLog {
    id: string
    preview: string
    timestamp: string
    source: string
    messages: Message[]
}

interface Message {
    id: string
    type: "user" | "assistant"
    content: string
    timestamp: string
    rating?: "up" | "down"
}

export function ChatLogs() {
    const [chatLogs, setChatLogs] = useState<any[]>([]);
    const [selectedChat, setSelectedChat] = useState<any>(null);
    const id = useParams();
    const agentId = id.id
    console.log(agentId)

    useEffect(() => {
        const fetchLogs = async () => {
            const data = await getChatLogs(agentId as string); // or use an API route
            setChatLogs(data);
        };
        fetchLogs();
    }, [agentId]);

    return (
        <>
            <div className="md:hidden">
                <h1>Chats not yet supported in mobile screens please view in your laptop/desktops</h1>
            </div>
            <div className="hidden md:flex h-full">
                {/* Chat List */}
                <div className="w-96 border-r border-gray-200 bg-white">
                    <div className="p-4 border-b border-gray-200">
                        <h3 className="text-lg font-semibold">Chat logs</h3>
                    </div>

                    <ScrollArea className="h-[calc(100vh-140px)]">
                        <div className="p-2">
                            {chatLogs.map((chat) => (
                                <div
                                    key={chat.id}
                                    className={`p-3 rounded-lg cursor-pointer transition-colors mb-2 ${selectedChat?.id === chat.id
                                        ? "bg-blue-50 border border-blue-200"
                                        : "hover:bg-gray-50"
                                        }`}
                                    onClick={() => setSelectedChat(chat)}
                                >
                                    <p className="text-sm text-gray-900 truncate mb-1">{chat.preview}</p>
                                    <span className="text-xs text-gray-500">{chat.timestamp}</span>
                                </div>
                            ))}
                        </div>
                    </ScrollArea>
                </div>

                {/* Chat View */}
                <div className="flex-1 bg-white h-full">
                    {selectedChat ? (
                        <div className="h-full flex flex-col">
                            <div className="p-4 border-b border-gray-200">
                                <span className="text-sm text-gray-500">{selectedChat.timestamp}</span>
                            </div>

                            <ScrollArea className="h-[calc(100vh-120px)] p-4">
                                <div className="space-y-4 max-w-3xl">
                                    {selectedChat.messages.map((message: any) => (
                                        <div
                                            key={message.id}
                                            className={`flex gap-3 ${message.type === "user" ? "justify-end" : "justify-start"
                                                }`}
                                        >
                                            <div
                                                className={`max-w-[70%] rounded-lg p-3 ${message.type === "user"
                                                    ? "bg-blue-200 text-white"
                                                    : "bg-gray-100 text-gray-900"
                                                    }`}
                                            >
                                                <div
                                                    className="text-gray-800 text-sm leading-relaxed"
                                                    dangerouslySetInnerHTML={{ __html: formatMarkdown(message.content) }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </ScrollArea>
                        </div>
                    ) : (
                        <div className="flex items-center justify-center h-full text-gray-500">
                            Select a chat to view details
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}
