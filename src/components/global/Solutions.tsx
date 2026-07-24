import React from 'react'
import { Card } from '../ui/card';
import { CloudUpload, Cpu, LineChart, MessageSquare } from 'lucide-react';
import { AiOutlineThunderbolt } from "react-icons/ai";

interface FeatureCardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
    bgColor: string;
    iconColor: string;
}

const Solutions = () => {
    return (
        <div id='about' className="min-h-screen md:-mt-0 -mt-56">
            <div className="container mx-auto px-4 pt-16 md:pt-12">
                {/* Hero Section */}
                <div className="text-center mb-8 md:mb-12 space-y-4">
                    <h1 className="text-2xl md:text-4xl font-semibold animate-fade-in">
                        Smart chatbot solution
                        <br />
                        for interactions.
                    </h1>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                    <FeatureCard
                        icon={<CloudUpload className="w-6 h-6" />}
                        title="Easy File Upload"
                        description="Seamlessly upload and manage your documents with our intuitive interface."
                        bgColor="bg-yellow-100"
                        iconColor="text-black"
                    />
                    <FeatureCard
                        icon={<AiOutlineThunderbolt className="w-6 h-6" />}
                        title="AI-Powered Analysis"
                        description="Advanced RAG and LLM technology to understand and process your documents intelligently."
                        bgColor="bg-green-100"
                        iconColor="text-black"
                    />
                    <FeatureCard
                        icon={<MessageSquare className="w-6 h-6" />}
                        title="Smart Responses"
                        description="Generate accurate, context-aware responses to user queries in real-time."
                        bgColor="bg-purple-100"
                        iconColor="text-black"
                    />
                </div>
            </div>
        </div>
    )
}

function FeatureCard({ icon, title, description, bgColor, iconColor }: FeatureCardProps) {
    return (
        <Card className="p-6 bg-[#f7f8fa] transition-all duration-300 backdrop-blur-sm border-muted">
            <div className={`w-12 h-12 rounded-lg ${bgColor} ${iconColor} flex items-center justify-center mb-4`}>
                {icon}
            </div>
            <h3 className="text-lg font-semibold mb-2">{title}</h3>
            <p className="text-sm text-gray-950">{description}</p>
        </Card>
    );
}

export default Solutions