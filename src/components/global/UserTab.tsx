"use client"
import React from 'react'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarImage } from '@/components/ui/avatar'
import { auth } from '@/lib/auth'
import Signout from './Signout'
import { useSession } from 'next-auth/react'

const UserTab = () => {
    const { data: session } = useSession()
    return (
        <div>
            <DropdownMenu>
                <DropdownMenuTrigger className="outline-none flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                        {session?.user && session.user.image && <AvatarImage
                            src={session.user.image ?? undefined}
                            alt="User avatar"
                        />}
                    </Avatar>
                    <p>{session?.user && session.user.name}</p>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="center" className="w-[240px] p-2 ml-5">
                    <div className="flex flex-col space-y-1 p-2">
                        <p className="text-sm font-medium transition-colors hover:text-gray-900">{session?.user && session.user.name}</p>
                        <p className="text-xs leading-none text-muted-foreground">{session?.user && session.user.email}</p>
                    </div>
                    <DropdownMenuItem className="w-full cursor-pointer text-sm">
                        <Signout />
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    )
}

export default UserTab