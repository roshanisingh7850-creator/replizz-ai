import { getAgents } from '@/actions/agent/queries'
import { hasAgent } from '@/actions/user/queries'
import { Button } from '@/components/ui/button'
import { Card, CardFooter } from '@/components/ui/card'
import { MessageCircle, MessageSquareMore } from 'lucide-react'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import React, { useState } from 'react'

const page = async () => {
    if (!(await hasAgent())) {
        return redirect('/create-agent')
    }
    function truncate(str: string, maxLength: number) {
        return str.length > maxLength ? str.slice(0, maxLength) + '...' : str;
    }
    const agent = await getAgents();

    return (
        <div className='mx-10 mt-5'>
            <div className='flex justify-between'>
                <h1 className='font-semibold text-2xl'>Your Agents</h1>
                <Link href={'/create-agent'}><Button>Create Agent</Button></Link>
            </div>
            <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
                {/* TEST: Duplicate your agent to see 2 per row on mobile, 4 per row on desktop */}
                {agent.map((agentItem, index) => (
                    <Link key={`${agentItem.id}-${index}`} href={`/chatbot/${agentItem.id}`}>
                        <Card className="bg-gray-100 border-gray-200 rounded-2xl flex flex-col items-center justify-center p-6 shadow-sm">
                            <div className="flex-1 flex items-center justify-center">
                                <MessageCircle className="size-8 md:size-16 text-gray-600 stroke-2" fill="none" />
                            </div>
                            <div className="text-center">
                                <p className="text-sm md:text-lg font-medium text-gray-900">
                                    {truncate(agentItem.name, 9)}
                                </p>
                            </div>
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
    )
}
export default page