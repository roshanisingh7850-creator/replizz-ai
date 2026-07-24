"use client"
import { ActivitySidebar } from "@/components/global/ActivitySidebar"
import { ChatLogs } from "@/components/global/ChatLogs"
import { Leads } from "@/components/global/Leads"
import { useSession } from "next-auth/react"
import { redirect } from "next/navigation"
import { useState } from "react"

export default function Chats() {
    const [activeTab, setActiveTab] = useState<"chat-logs" | "leads">("chat-logs")
    // const { data: session } = useSession()
    // if (!session) {
    //     return redirect('/')
    // }
    return (
        <div className="flex h-screen bg-gray-50">
            <ActivitySidebar activeTab={activeTab} onTabChange={setActiveTab} />
            <div className="flex-1">{activeTab === "chat-logs" ? <ChatLogs /> : ''}</div>
        </div>
    )
}
