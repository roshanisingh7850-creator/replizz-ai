"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useSession } from "next-auth/react";
import { Drawer, DrawerContent, DrawerTrigger } from "@/components/ui/drawer";
import { Dialog, DialogTitle } from "../ui/dialog";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const { data: session } = useSession();

    useEffect(() => {
        const handleScroll = () => {
            const isScrolled = window.scrollY > 10;
            setScrolled(isScrolled);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToSection = (sectionId: string) => {
        const section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <header
            className={`fixed top-0 left-0 mt-6 right-0 z-50 transition-all duration-300 mx-6 md:mx-20  md:px-8 ${scrolled
                ? "mt-4 mx-4 md:mx-28 bg-white/70 backdrop-blur-lg rounded-full px-5 shadow-lg"
                : ""
                }`}
        >
            <nav
                className={`flex items-center justify-between max-w-7xl h-16 ${scrolled ? "" : "px-0"
                    }`}
            >
                <Link href="/" className="flex items-center gap-2">
                    <div className="w-8 h-8">
                        <img src="/logo.png" alt="Logo" />
                    </div>
                    <span className="text-xl font-semibold">Replizz</span>
                </Link>

                <div className="hidden md:flex items-center gap-8">
                    <Link href="/" className="text-sm font-medium hover:text-primary">
                        Home
                    </Link>
                    <button
                        onClick={() => scrollToSection("about")}
                        className="text-sm font-medium hover:text-primary cursor-pointer"
                    >
                        About
                    </button>
                    <button
                        onClick={() => scrollToSection("features")}
                        className="text-sm font-medium hover:text-primary cursor-pointer"
                    >
                        Features
                    </button>
                    <button
                        onClick={() => scrollToSection("pricing")}
                        className="text-sm font-medium hover:text-primary cursor-pointer"
                    >
                        Pricing
                    </button>
                    <button
                        onClick={() => scrollToSection("faq")}
                        className="text-sm font-medium hover:text-primary cursor-pointer"
                    >
                        FAQ
                    </button>
                </div>

                {session ? (
                    <Link href={"/dashboard"}>
                        <Button
                            variant="outline"
                            className="hidden border border-black rounded-full bg-transparent hover:bg-transparent md:flex items-center gap-2 cursor-pointer"
                        >
                            Dashboard
                        </Button>
                    </Link>
                ) : (
                    <Link href={"/get-started"}>
                        <Button
                            variant="outline"
                            className="hidden border border-black rounded-full bg-transparent cursor-pointer hover:bg-transparent md:flex items-center gap-2"
                        >
                            Get started
                        </Button>
                    </Link>
                )}

                {/* Mobile Drawer */}
                <div className="md:hidden">
                    <Drawer>
                        <DrawerTrigger asChild>
                            <Button variant="outline" size="icon">
                                <svg
                                    width="24"
                                    height="24"
                                    viewBox="0 0 15 15"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M1.5 3C1.22386 3 1 3.22386 1 3.5C1 3.77614 1.22386 4 1.5 4H13.5C13.7761 4 14 3.77614 14 3.5C14 3.22386 13.7761 3 13.5 3H1.5ZM1 7.5C1 7.22386 1.22386 7 1.5 7H13.5C13.7761 7 14 7.22386 14 7.5C14 7.77614 13.7761 8 13.5 8H1.5C1.22386 8 1 7.77614 1 7.5ZM1 11.5C1 11.2239 1.22386 11 1.5 11H13.5C13.7761 11 14 11.2239 14 11.5C14 11.7761 13.7761 12 13.5 12H1.5C1.22386 12 1 11.7761 1 11.5Z"
                                        fill="currentColor"
                                        fillRule="evenodd"
                                        clipRule="evenodd"
                                    />
                                </svg>
                            </Button>
                        </DrawerTrigger>
                        <DrawerContent className="p-4 space-y-4 items-start text-left">
                            <DialogTitle className="text-left">Navigations</DialogTitle>
                            <Link
                                href="/"
                                className="block text-sm font-medium hover:text-primary"
                            >
                                Home
                            </Link>
                            <button
                                onClick={() => scrollToSection("about")}
                                className="block text-sm font-medium hover:text-primary"
                            >
                                About
                            </button>
                            <button
                                onClick={() => scrollToSection("features")}
                                className="block text-sm font-medium hover:text-primary"
                            >
                                Features
                            </button>
                            <button
                                onClick={() => scrollToSection("pricing")}
                                className="block text-sm font-medium hover:text-primary"
                            >
                                Pricing
                            </button>
                            <button
                                onClick={() => scrollToSection("faq")}
                                className="block text-sm font-medium hover:text-primary"
                            >
                                FAQ
                            </button>

                            {session ? (
                                <Link href="/dashboard" className="block w-full">
                                    <Button variant="outline" className="w-full">
                                        Dashboard
                                    </Button>
                                </Link>
                            ) : (
                                <Link href="/get-started" className="block w-full">
                                    <Button variant="outline" className="w-full">
                                        Get started
                                    </Button>
                                </Link>
                            )}
                        </DrawerContent>
                    </Drawer>
                </div>
            </nav>
        </header>
    );
}
