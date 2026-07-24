"use client"
import { useState } from "react"
import UserTab from "./UserTab"
import Link from "next/link"
import { useParams, usePathname } from "next/navigation"

export default function NavigationChatbot() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const pathname = usePathname()
    const params = useParams()
    const id = params.id

    const navItems = [
        { name: "Test", href: `/chatbot/${id}` },
        { name: "Chats", href: `/chatbot/${id}/chats` },
        { name: "Train", href: `/chatbot/${id}/train`},
        { name: "Install", href: `/chatbot/${id}/install`},
        { name: "Settings", href: `/chatbot/${id}/settings`, },
    ].map((item) => ({
        ...item,
        active: pathname === item.href,
    }))

    return (
        <>
            <nav className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
                <div className="flex items-center space-x-8">
                    <Link href="/dashboard" className="flex gap-x-2 justify-center">
                        <div className="w-8 h-8">
                            <img src="/logo.png" alt="" />
                        </div>
                        <span className="text-xl font-semibold">Replizz</span>
                    </Link>
                </div>
                <div className="hidden md:flex items-center space-x-8">
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`text-sm font-medium transition-colors hover:text-gray-900 ${item.active ? "text-gray-900 font-bold" : "text-gray-500 hover:text-gray-700"
                                }`}
                        >
                            {item.name}
                        </Link>
                    ))}
                </div>
                <div className="hidden md:block">
                    <UserTab />
                </div>

                {/* Mobile menu button */}
                <div className="md:hidden">
                    <button
                        onClick={() => setIsMobileMenuOpen(true)}
                        className="text-gray-500 hover:text-gray-700 p-2"
                        aria-label="Open menu"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                </div>
            </nav>

            {/* Mobile Drawer */}
            {isMobileMenuOpen && (
                <>
                    <div
                        className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
                        onClick={() => setIsMobileMenuOpen(false)}
                    />

                    {/* Drawer */}
                    <div
                        className={`fixed bottom-0 left-0 right-0 bg-white rounded-t-2xl shadow-2xl z-50 transform transition-transform duration-300 ease-out md:hidden ${isMobileMenuOpen ? "translate-y-0" : "translate-y-full"
                            }`}
                    >
                        {/* Drawer Handle */}
                        <div className="flex justify-center pt-4 pb-2">
                            <div className="w-12 h-1 bg-gray-300 rounded-full"></div>
                        </div>

                        {/* Drawer Header */}
                        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
                            <h2 className="text-lg font-semibold text-gray-900">Menu</h2>
                            <button
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="text-gray-400 hover:text-gray-600 p-2"
                                aria-label="Close menu"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        {/* Navigation Items */}
                        <div className="px-6 py-4 max-h-96 overflow-y-auto">
                            <div className="space-y-1">
                                {navItems.map((item) => (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className={`block px-4 py-3 rounded-lg text-base font-medium transition-colors ${item.active ? "bg-gray-100 text-gray-900" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                                            }`}
                                    >
                                        {item.name}
                                    </Link>
                                ))}
                            </div>
                            <div className="mt-5">
                                <UserTab />
                            </div>
                        </div>
                        <div className="h-8"></div>
                    </div>
                </>
            )}
        </>
    )
}