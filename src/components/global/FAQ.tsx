'use client'

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"

export default function Questions() {
    return (
        <div id="faq" className="w-full max-w-2xl mx-auto px-4 py-12 mb-10">
            <h1 className="text-2xl md:text-4xl text-center mb-16 font-semibold animate-fade-in">Frequently asked questions</h1>
            <Accordion type="single" collapsible className="w-full space-y-4">
                <AccordionItem value="item-1" className="border border-[#9333EA] rounded-lg px-4 sm:px-6 bg-gray-50/50 data-[state=open]:bg-white">
                    <AccordionTrigger className="text-base sm:text-lg text-gray-600 hover:no-underline py-4 text-left [&[data-state=open]>svg]:rotate-180 transition-all">
                        Is it difficult to set up an AI chatbot?
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-600 pb-4 text-sm sm:text-base">
                        Not at all! Setting up Replizz AI's chatbot is super simple—no coding expertise needed. Just train your agent and embed the iframe wherever you want in your website
                    </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-2" className="border border-[#9333EA] rounded-lg px-4 sm:px-6 bg-gray-50/50 data-[state=open]:bg-white">
                    <AccordionTrigger className="text-base sm:text-lg text-gray-600 hover:no-underline py-4 text-left [&[data-state=open]>svg]:rotate-180 transition-all">
                        What is the cost of an AI chatbot SaaS?
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-600 pb-4 text-sm sm:text-base">
                        The cost of an AI chatbot SaaS depends on the features, and usage. Pricing model include a free tier to start from
                    </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-3" className="border border-[#9333EA] rounded-lg px-4 sm:px-6 bg-gray-50/50 data-[state=open]:bg-white">
                    <AccordionTrigger className="text-base sm:text-lg text-gray-600 hover:no-underline py-4 text-left [&[data-state=open]>svg]:rotate-180 transition-all">
                        How scalable is the chatbot?
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-600 pb-4 text-sm sm:text-base">
                        AI chatbot SaaS solutions are highly scalable. They can handle increasing traffic and users by leveraging cloud-based infrastructure
                    </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-4" className="border border-[#9333EA] rounded-lg px-4 sm:px-6 bg-gray-50/50 data-[state=open]:bg-white">
                    <AccordionTrigger className="text-base sm:text-lg text-gray-600 hover:no-underline py-4 text-left [&[data-state=open]>svg]:rotate-180 transition-all">
                        Is the chatbot available 24/7?
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-600 pb-4 text-sm sm:text-base">
                        Yes, AI chatbots are designed to be operational 24/7. They provide consistent support and engagement for customers at any time, improving user experience
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </div>
    )
}