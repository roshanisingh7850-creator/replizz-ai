"use client"
import { createAgent } from "@/actions/agent/queries"
import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Loader2 } from "lucide-react"
import { redirect } from "next/navigation"
import { useState } from "react"
import { toast } from "sonner"

export default function Page() {
    const [name, setName] = useState("")
    const [url, setUrl] = useState("")
    const [loading,setLoading] = useState(false)
    const handleSubmit = async () => {
        try {
            if(!name || !url){
                return toast.error("Please fill all the fields to create your agent")
            }
            setLoading(true)
            await createAgent({ name, url });
            toast.success("Agent created successfully");
        } catch (error: any) {
            const errorMessage =
                typeof error === "string"
                    ? error
                    : error?.message || "Something went wrong";
            toast.error(errorMessage);
            console.error(error);
        }finally{
            setLoading(false)
            redirect('/dashboard')
        }
    }
    return (
        <div className="absolute flex justify-center items-center inset-0 -z-10 h-full w-full bg-white bg-[radial-gradient(#e5e7eb_1px,transparent_1.5px)] [background-size:16px_16px]">
            <Card className="w-full max-w-sm">
                <CardHeader>
                    <CardTitle>Create your AI Agent</CardTitle>
                    <CardDescription>
                        Enter your business or website name and website URL to get started
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form>
                        <div className="flex flex-col gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="email">Website/Business Name</Label>
                                <Input
                                    id="name"
                                    value={name}
                                    onChange={e => setName(e.target.value)}
                                    type="text"
                                    placeholder="replizz-ai"
                                    required
                                />
                            </div>
                            <div className="grid gap-2">
                                <div className="flex items-center">
                                    <Label htmlFor="password">Website URL</Label>
                                </div>
                                <Input
                                    value={url}
                                    placeholder="replizz-ai.vercel.app"
                                    onChange={e => setUrl(e.target.value)}
                                    id="website" type="url" required />
                            </div>
                        </div>
                    </form>
                </CardContent>
                <CardFooter className="flex-col gap-2">
                    <Button onClick={handleSubmit} type="submit" className="w-full">
                        {loading ? <Loader2 className="animate-spin size-4"/>:'Create Agent'}
                    </Button>
                </CardFooter>
            </Card>
        </div>
    )
}