"use client"

import { useState, useEffect } from "react"
import { X } from "lucide-react"

interface ConversationSet {
    id: number
    messages: {
        text: string
        isUser: boolean
        delay: number
    }[]
    displayDuration: number
}

const conversationSets: ConversationSet[] = [
    {
        id: 1,
        messages: [
            { text: "Hello", isUser: true, delay: 500 },
            { text: "Hello! Welcome to Replizz AI. How can I assist you today? 😊", isUser: false, delay: 1500 },
        ],
        displayDuration: 3000,
    },
    {
        id: 2,
        messages: [
            { text: "What is Replizz AI", isUser: true, delay: 500 },
            {
                text: "Replizz AI is an AI-powered customer support platform designed to help businesses automate and enhance their customer service experience.",
                isUser: false,
                delay: 2000,
            },
        ],
        displayDuration: 4000,
    },
    {
        id: 3,
        messages: [
            { text: "How does it work?", isUser: true, delay: 500 },
            {
                text: "It uses advanced AI to understand customer queries and provide instant, accurate responses 24/7.",
                isUser: false,
                delay: 1800,
            },
        ],
        displayDuration: 3500,
    },
]

export default function MobileChatbotMockup() {
    const [currentSetIndex, setCurrentSetIndex] = useState(0)
    const [visibleMessages, setVisibleMessages] = useState<any[]>([])

    useEffect(() => {
        const showConversationSet = async () => {
            const currentSet = conversationSets[currentSetIndex]

            // Clear previous messages
            setVisibleMessages([])

            // Show messages in sequence
            for (let i = 0; i < currentSet.messages.length; i++) {
                const message = currentSet.messages[i]

                await new Promise((resolve) => setTimeout(resolve, message.delay))

                setVisibleMessages((prev) => [
                    ...prev,
                    {
                        ...message,
                        id: `${currentSetIndex}-${i}-${Date.now()}`,
                    },
                ])
            }

            // Wait for display duration then clear and move to next set
            await new Promise((resolve) => setTimeout(resolve, currentSet.displayDuration))

            setVisibleMessages([])

            // Small pause before next set
            await new Promise((resolve) => setTimeout(resolve, 800))

            setCurrentSetIndex((prev) => (prev + 1) % conversationSets.length)
        }

        showConversationSet()
    }, [currentSetIndex])

    return (
        <div className="min-h-screen -mt-28 flex items-center justify-center overflow-hidden">
            {/* Mobile Phone Mockup - Cut off at bottom with no black frame at bottom */}
            <div className="relative">
                {/* Phone Screen - No black frame, just the screen cut at bottom */}
                <div className="w-80 h-[400px] md:h-[390px] bg-white rounded-t-[3rem] overflow-hidden border-t-8 border-l-8 border-r-8 border-black">
                    {/* Status Bar */}
                    <div className="flex justify-between items-center px-6 py-3 text-sm font-medium">
                        <span>11:20</span>
                        <div className="flex items-center gap-1">
                            <div className="flex gap-1">
                                <div className="w-1 h-3 bg-black rounded-full"></div>
                                <div className="w-1 h-3 bg-black rounded-full"></div>
                                <div className="w-1 h-3 bg-black rounded-full"></div>
                                <div className="w-1 h-3 bg-white rounded-full"></div>
                            </div>
                            <div className="ml-2">
                                <svg width="18" height="12" viewBox="0 0 18 12" fill="none">
                                    <path
                                        d="M1 4C1 2.89543 1.89543 2 3 2H15C16.1046 2 17 2.89543 17 4V8C17 9.10457 16.1046 10 15 10H3C1.89543 10 1 9.10457 1 8V4Z"
                                        stroke="black"
                                        strokeWidth="1"
                                    />
                                    <path d="M17 6H19V6" stroke="black" strokeWidth="1" />
                                </svg>
                            </div>
                            <div className="w-6 h-3 border border-black rounded-sm">
                                <div className="w-4 h-1.5 bg-black rounded-sm m-0.5"></div>
                            </div>
                        </div>
                    </div>

                    {/* Chat Interface */}
                    <div className="flex-1 flex flex-col h-full">
                        {/* Chat Header */}
                        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
                            <div className="flex items-center gap-3">
                                <img src="/logo.png" className="size-8" alt="logo" />
                                <span className="font-medium text-gray-800">AI Assistant</span>
                            </div>
                            <X className="w-5 h-5 text-gray-400" />
                        </div>

                        {/* Messages Container */}
                        <div className="flex-1 px-4 py-6 space-y-4 overflow-hidden">
                            {visibleMessages.map((message) => (
                                <div
                                    key={message.id}
                                    className={`flex ${message.isUser ? "justify-end" : "justify-start"} animate-in slide-in-from-bottom-2 duration-500`}
                                >
                                    <div
                                        className={`max-w-[75%] px-4 py-3 rounded-2xl ${message.isUser
                                            ? "bg-blue-500 text-white rounded-br-md"
                                            : "bg-gray-100 text-gray-800 rounded-bl-md"
                                            }`}
                                    >
                                        <p className="text-sm leading-relaxed">{message.text}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
