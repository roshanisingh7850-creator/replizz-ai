"use client";
import { useChat } from "@ai-sdk/react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowDown, SendHorizonal } from "lucide-react";
import Link from "next/link";
import { redirect, useParams } from "next/navigation";
import { formatMarkdown } from "@/lib/utils";
import { useSession } from "next-auth/react";

export default function HomePage() {
    const id = useParams()
    const agentId = id.id
    const [chatId, setChatId] = useState<string | null>(null)
    const [showScrollDown, setShowScrollDown] = useState(false);

    const [initialMessages, setInitialMessages] = useState([]);
    
    // const {data:session} = useSession()
    // if(!session?.user){
    //     return redirect('/')
    // }

    useEffect(() => {
        const fetchMessages = async () => {
            const res = await fetch(`/api/chat?chatId=${chatId}`);
            const data = await res.json();
            setInitialMessages(data);
        };

        fetchMessages();
    }, [chatId]);

    const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
        initialMessages,
        body: { chatId }
    });

    useEffect(() => {
        const key = `chatId-${agentId}`;
        let existingChatId = localStorage.getItem(key)
        if (!existingChatId) {
            existingChatId = crypto.randomUUID()
            localStorage.setItem(key, existingChatId)
        }
        setChatId(existingChatId)
    }, [])
    if (!chatId) return null

    const onSubmit = (e: any) => {
        e.preventDefault();
        handleSubmit(e, {
            body: {
                query: input,
                agentId: agentId,
                chatId
            },
        });
    };

    const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
        const target = e.currentTarget;
        const nearBottom = target.scrollHeight - target.scrollTop - target.clientHeight < 80;
        setShowScrollDown(!nearBottom);
    };
    // const messagesEndRef = useRef<HTMLDivElement | null>(null);
    // const scrollToBottom = () => {
    //     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    // };

    return (
        <div className="flex justify-center items-center min-h-[80vh]">
            <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 w-80 h-96 flex flex-col overflow-hidden">
                <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-gray-50">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-purple-500 rounded-full flex items-center justify-center">
                            <div className="w-3 h-3 bg-white/30 rounded-full" />
                        </div>
                        <span className="text-sm font-medium text-gray-700">AI Assistant</span>
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-white">
                    {messages.map((message) => (
                        <div key={message.id}>
                            {message.role === "assistant" ? (
                                <div className="flex justify-start">
                                    <div className="max-w-[85%] bg-gray-50 rounded-2xl rounded-tl-md px-3 py-2">
                                        <div
                                            className="text-gray-800 text-sm leading-relaxed"
                                            dangerouslySetInnerHTML={{ __html: formatMarkdown(message.content) }}
                                        />
                                    </div>
                                </div>
                            ) : (
                                <div className="flex justify-end">
                                    <div className="max-w-[85%] bg-gray-200 rounded-2xl rounded-tr-md px-3 py-2">
                                        <p className="text-gray-800 text-xs leading-relaxed">{message.content}</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}

                    {isLoading && (
                        <div className="flex justify-start">
                            <div className="bg-gray-50 rounded-2xl rounded-tl-md px-3 py-2">
                                <div className="flex space-x-1">
                                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" />
                                    <div
                                        className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"
                                        style={{ animationDelay: "0.1s" }}
                                    />
                                    <div
                                        className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"
                                        style={{ animationDelay: "0.2s" }}
                                    />
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* {showScrollDown && (
                    <button
                        onClick={scrollToBottom}
                        className="absolute bottom-20 right-4 z-20 bg-white border border-gray-300 shadow-md rounded-full p-2 hover:bg-gray-100"
                    >
                        <ArrowDown className="w-4 h-4 text-gray-600" />
                    </button>
                )} */}

                <div className="p-3 border-t border-gray-100 bg-gray-50">
                    <form onSubmit={onSubmit} className="flex gap-2">
                        <Input
                            value={input}
                            onChange={handleInputChange}
                            placeholder="Type your message..."
                            className="flex-1 rounded-full border-gray-200 px-3 py-1.5 text-xs focus:border-gray-300 focus:ring-0 h-8"
                            disabled={isLoading}
                        />
                        <Button
                            type="submit"
                            disabled={isLoading || !input.trim()}
                            size="sm"
                            className="rounded-full px-4 bg-gray-900 hover:bg-gray-800 h-8 text-xs"
                        >
                            <SendHorizonal />
                        </Button>
                    </form>
                    <Link href="/">
                        <p className="text-[10px] text-gray-500 mt-1.5 text-center">Powered by Replizz-AI</p>
                    </Link>
                </div>
            </div>
        </div>
    );
}
