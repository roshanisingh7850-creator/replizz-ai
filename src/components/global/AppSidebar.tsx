import { Calendar, Home, Inbox, Search, Settings, Star } from "lucide-react"

import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar"


// Menu items.
const items = [
    {
        title: "Dashboard",
        url: "/dashboard",
        icon: Home,
    },
    {
        title: "All Questions",
        url: "/dashboard/all",
        icon: Inbox,
    },
    {
        title: "Revise",
        url: "/dashboard/revise",
        icon: Calendar,
    },
    {
        title: "Starred Question",
        url: "/dashboard/starred",
        icon: Star,
    }
]

export function AppSidebar() {
    return (
        <Sidebar>
            <SidebarContent>
                <div className="flex flex-col justify-between h-full">
                    <div>
                        <SidebarGroup>
                            <SidebarGroupLabel>Recurio</SidebarGroupLabel>
                            <SidebarGroupContent>
                                <SidebarMenu>
                                    {items.map((item) => (
                                        <SidebarMenuItem key={item.title}>
                                            <SidebarMenuButton asChild>
                                                <a href={item.url}>
                                                    <item.icon />
                                                    <span>{item.title}</span>
                                                </a>
                                            </SidebarMenuButton>
                                        </SidebarMenuItem>
                                    ))}
                                </SidebarMenu>
                            </SidebarGroupContent>
                        </SidebarGroup>
                    </div>

                    <div className="p-4"> 
                        {/* <UserTab /> */}
                    </div>
                </div>
            </SidebarContent>
        </Sidebar>
    )
}