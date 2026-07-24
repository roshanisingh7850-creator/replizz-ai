"use client"
import ChatBot from '@/components/global/Chatbot'
import { useParams } from 'next/navigation'
import React, { useEffect, useState } from 'react'

const page = () => {
    const [chatId, setChatId] = useState<string | null>(null)
    const id = useParams();
    const agentId = id.id

    useEffect(() => {
        const key = `chatId-${agentId}`;
        let existingChatId = localStorage.getItem(key)
        if (!existingChatId) {
            existingChatId = crypto.randomUUID()
            localStorage.setItem(key, existingChatId)
        }
        setChatId(existingChatId)
    }, [agentId])
    if (!chatId) return null
    return (
        <div className="bg-transparent min-h-screen w-full">
            <ChatBot isEmbedded={true} chatId={chatId} agentId={agentId as string} />
        </div>
    )
}

export default page