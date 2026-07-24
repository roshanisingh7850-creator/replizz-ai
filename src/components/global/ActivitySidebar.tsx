"use client"

import { MessageSquare, Users } from "lucide-react"
import { cn } from "@/lib/utils"

interface ActivitySidebarProps {
    activeTab: "chat-logs" | "leads"
    onTabChange: (tab: "chat-logs" | "leads") => void
}

export function ActivitySidebar({ activeTab, onTabChange }: ActivitySidebarProps) {
    const menuItems = [
        {
            id: "chat-logs" as const,
            label: "Chat Logs",
            icon: MessageSquare,
        },
        // {
        //     id: "leads" as const,
        //     label: "Leads",
        //     icon: Users,
        // },
    ]

    return (
        <div className="w-64 bg-white border-r border-gray-200 p-4">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Activity</h2>
            <nav className="space-y-2">
                {menuItems.map((item) => {
                    const Icon = item.icon
                    return (
                        <button
                            key={item.id}
                            onClick={() => onTabChange(item.id)}
                            className={cn(
                                "w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors",
                                activeTab === item.id
                                    ? "bg-gray-100 text-gray-900"
                                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
                            )}
                        >
                            <Icon className="h-4 w-4" />
                            {item.label}
                        </button>
                    )
                })}
            </nav>
        </div>
    )
}
