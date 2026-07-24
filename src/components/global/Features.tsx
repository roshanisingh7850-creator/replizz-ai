import React from 'react';
import { Brain, SlidersHorizontal, Languages, ShieldIcon } from 'lucide-react';

function FeatureCard({ icon: Icon, title, description }: { icon: React.ElementType, title: string, description: string }) {
    return (
        <div className="flex gap-6 mb-12">
            <div className="flex-shrink-0">
                <div className="md:size-14 size-10 rounded-full bg-purple-100 flex items-center justify-center">
                    <Icon className="md:size-6 size-4 text-purple-600" />
                </div>
            </div>
            <div>
                <h3 className="text-lg md:text-xl font-semibold mb-2">{title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm md:text-lg">{description}</p>
            </div>
        </div>
    );
}

function Features() {
    return (
        <div id='features' className="min-h-screen p-8 mt-10 md:-mt-28 md:mx-20">
            <h1 className='text-center mb-16 text-2xl md:text-4xl font-semibold animate-fade-in'>Essential features of AI <br className='hidden md:block' /> Replizz assistant</h1>
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Left side - Features */}
                <div className="space-y-8">
                    <FeatureCard
                        icon={ShieldIcon}
                        title="Secure Data Handling"
                        description="With a strong emphasis on privacy and form compliance, the AI chatbot ensures that all user interactions are handled securely."
                    />
                    <FeatureCard
                        icon={SlidersHorizontal}
                        title="Customizable Responses"
                        description="Adjust interactions: Personalize dialogues and workflows to seamlessly match your brand's style."
                    />
                    <FeatureCard
                        icon={Languages}
                        title="Multilingual Support"
                        description="Expand your reach with multi-language support, improving accessibility and connecting globally."
                    />
                </div>

                {/* Right side - Image placeholder */}
                <div className="hidden md:block">
                    <img
                        src="/i3.png"
                        alt="Settings Interface"
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>
        </div>
    );
}

export default Features;