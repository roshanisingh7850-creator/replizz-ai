import { Menu, MenuIcon } from 'lucide-react'
import React, { useState } from 'react'
import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerDescription,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
} from "@/components/ui/drawer"
import Link from 'next/link'



const ModalMobile = () => {
    const navItems = [
        { name: "Playground", href: "/playground" },
        { name: "Activity", href: "/activity" },
        { name: "Analytics", href: "/analytics" },
        { name: "Sources", href: "/sources", active: true },
        { name: "Actions", href: "/actions" },
        { name: "Contacts", href: "/contacts" },
        { name: "Connect", href: "/connect" },
        { name: "Settings", href: "/settings" },
    ]
    return (
        <div className="md:hidden flex items-center justify-between p-4 border-b border-gray-200">
            <p className="text-lg/7 font-semibold text-brand-900">
                SaaSNotify
            </p>
            <Drawer>
                <DrawerTrigger><MenuIcon /></DrawerTrigger>
                <DrawerContent className='p-3'>
                    <div className="hidden md:flex items-center space-x-8">
                        {navItems.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`text-sm font-medium transition-colors hover:text-gray-900 ${item.active ? "text-gray-900" : "text-gray-500 hover:text-gray-700"
                                    }`}
                            >
                                {item.name}
                            </Link>
                        ))}
                    </div>
                </DrawerContent>
            </Drawer>
        </div>
    )
}

export default ModalMobile