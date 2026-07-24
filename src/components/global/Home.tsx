"use client"
import React, { useState } from 'react'
import { Card } from '../ui/card'
import { ArrowRight, Menu, MessageSquare, Search, Send } from 'lucide-react'
// import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MessageCircle, Zap, Users } from "lucide-react";
// import { companies, Company } from './Company'
// import Review from './Testimonials'
// import Cta from './Cta'
import Navbar from './Navbar';
import MobileChatbotMockup from './MobileComponent';
import Solutions from './Solutions';
import Features from './Features';
import Questions from './FAQ';
import PricingComponent from './Pricing';
import Link from 'next/link';
import Script from 'next/script';
import SimplePricing from './PricingComponent';
import BentoGrid1 from './GridFeature';


const Home = () => {
    const [isChatOpen, setIsChatOpen] = useState(false);
    return (
        <div>
            <div className='flex justify-center'>
                <div className=" w-full h-[133vh] mx-4 md:mx-10 my-5 rounded-2xl">
                    <Navbar />
                    <div className="container mx-auto px-4 relative">
                        <div className="text-center max-w-7xl mx-auto md:mb-12 mt-28 md:mt-28">
                            <h1 className="text-xl md:text-4xl lg:text-5xl font-semibold mb-6 mx-auto max-w-3xl leading-tight break-words text-center">
                                Automate Real-Time Customer Interactions with Replizz-AI
                            </h1>
                            <p className="text-black text-xs md:text-sm">
                                Boost sales with AI chatbots – instant replies, 24/7 support, and effortless bot training.
                            </p>
                            <p className="text-black text-sm mb-8">Designed to respond intelligently.</p>
                            <Link href={'/get-started'}>
                                <Button className="rounded-full cursor-pointer text-xs px-5 py-5 -mt-40 bg-black hover:bg-gray-800 text-white">
                                    Start for free
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Button>
                            </Link>
                        </div>
                        <div className="">
                            <MobileChatbotMockup />
                        </div>
                    </div>
                </div>
            </div>
            <div>
                <Solutions />
                <Features />
                {/* <BentoGrid1/> */}
                <SimplePricing />
                <h1 className="text-center mt-5 text-sm text-gray-500">Have a doubt? Talk to me on <a href="https://wa.me/+916001612673" target="_blank" rel="noopener noreferrer" className="text-blue-500">WhatsApp.</a></h1>
                <Questions />
            </div>
            <Script
                src="/embed.js"
                strategy="afterInteractive"
                data-agent-id="PsEJTnTZtNvvrWzdv3Jtf"
            />
        </div>
    )
}

export default Home