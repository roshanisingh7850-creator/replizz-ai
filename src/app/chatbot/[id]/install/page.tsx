"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check, Copy } from "lucide-react"
import { useParams } from "next/navigation"

export default function ChatbotIframeCode() {
    const [copied, setCopied] = useState(false)
    const id = useParams()
    const agentId = id.id

    const iframeCode = `<iframe
    src="https://replizz-ai.vercel.app/agent/${agentId}"
    style="position: fixed; bottom: 0; right: 0; width: 400px; height: 500px; border: none; z-index: 9999;"
></iframe>`

    const nextJsScriptCode = `import Script from 'next/script';

<Script
    src="https://replizz-ai.vercel.app/embed.js"
    strategy="afterInteractive"
    data-agent-id="${agentId}"
/>`

    const htmlScriptCode = `<script
  src="https://replizz-ai.vercel.app/embed.js"
  data-agent-id="${agentId}"
></script>`

    const copyToClipboard = async (code: string) => {
        try {
            await navigator.clipboard.writeText(code)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        } catch (err) {
            console.error("Failed to copy text: ", err)
        }
    }

    return (
        <div className="min-h-[80vh] bg-gray-50 p-6">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Chatbot Integration Code</h1>
                    <p className="text-gray-600">Copy and paste your preferred integration code below. We recommend using the script tag integration for a seamless user experience, as iframes may occasionally interfere with your website layout or visibility.</p>
                </div>

                {/* Iframe code */}
                <Card className="mb-8">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="text-xl">HTML Iframe Code</CardTitle>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => copyToClipboard(iframeCode)}
                            className="flex items-center gap-2 bg-transparent"
                        >
                            {copied ? <><Check className="h-4 w-4" />Copied!</> : <><Copy className="h-4 w-4" />Copy Code</>}
                        </Button>
                    </CardHeader>
                    <CardContent>
                        <pre className="bg-gray-800 text-gray-100 p-4 rounded-md overflow-x-auto text-sm">
                            {iframeCode}
                        </pre>
                    </CardContent>
                </Card>

                {/* Next.js Script code */}
                <Card className="mb-8">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="text-xl">Next.js Script Integration</CardTitle>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => copyToClipboard(nextJsScriptCode)}
                            className="flex items-center gap-2 bg-transparent"
                        >
                            {copied ? <><Check className="h-4 w-4" />Copied!</> : <><Copy className="h-4 w-4" />Copy Code</>}
                        </Button>
                    </CardHeader>
                    <CardContent>
                        <pre className="bg-gray-800 text-gray-100 p-4 rounded-md overflow-x-auto text-sm">
                            {nextJsScriptCode}
                        </pre>
                    </CardContent>
                </Card>

                {/* Normal HTML script code */}
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="text-xl">Normal HTML Script Integration</CardTitle>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => copyToClipboard(htmlScriptCode)}
                            className="flex items-center gap-2 bg-transparent"
                        >
                            {copied ? <><Check className="h-4 w-4" />Copied!</> : <><Copy className="h-4 w-4" />Copy Code</>}
                        </Button>
                    </CardHeader>
                    <CardContent>
                        <pre className="bg-gray-800 text-gray-100 p-4 rounded-md overflow-x-auto text-sm">
                            {htmlScriptCode}
                        </pre>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
