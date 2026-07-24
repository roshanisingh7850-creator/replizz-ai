"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Upload, Trash2, Save, Copy, TriangleAlert, Loader2 } from "lucide-react"
import { useState, useRef, useEffect } from "react"
import { UploadButton } from "@/lib/uploadthing"
import { redirect, useParams } from "next/navigation"
import { getAgentbyId, updateAgentImage } from "@/actions/agent/queries"
import { toast } from "sonner"
import { getUserPlan } from "@/actions/user/queries"
import { useSession } from "next-auth/react"
// import "@uploadthing/react/styles.css";

type Agent = {
    id: string;
    name: string;
    image?: string | null;
    url: string;
};


export default function AgentSettings() {
    const [agentImage, setAgentImage] = useState("/placeholder.svg?height=100&width=100")
    const [agent, setAgent] = useState<Agent | null>(null);
    const [agentLoading, setAgentLoading] = useState(false)
    const [planLoading, setPlanLoading] = useState(false)
    const [plan, setPlan] = useState('')
    const id = useParams();
    const agentId = id.id

    // const { data: session } = useSession()
    // if (!session) {
    //     return redirect('/')
    // }

    useEffect(() => {
        const fetchPlan = async () => {
            setPlanLoading(true)
            const res = await getUserPlan();
            setPlan(res.plan);
            setPlanLoading(false)
        };

        fetchPlan();
    }, []);

    useEffect(() => {
        const fetchAgent = async () => {
            setAgentLoading(true)
            const res = await getAgentbyId(agentId as string);
            setAgent(res);
            setAgentLoading(false)
        };

        fetchAgent();
    }, [agentId])
    console.log(agent)

    const handleDelete = () => {
        // Handle delete logic here
        console.log("Deleting agent:", agentId)
    }

    const copyAgentId = () => {
        navigator.clipboard.writeText(agentId as string)
    }

    if (agentLoading && planLoading) {
        return (
            <div className="flex justify-center items-center min-h-[80vh]">
                <Loader2 className="animate-spin size-10 text-gray-500" />
            </div>
        )
    }

    return (
        <div className="container max-w-2xl mx-auto p-6 space-y-6">
            <div className="space-y-2">
                <h1 className="text-3xl font-bold">Agent Settings</h1>
                <p className="text-muted-foreground">Manage your agent configuration and preferences</p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Agent Information</CardTitle>
                    <CardDescription>Basic information about your agent</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    {/* Agent ID */}
                    <div className="space-y-2">
                        <Label htmlFor="agent-id">Agent ID</Label>
                        <div className="flex items-center space-x-2">
                            <Input disabled id="agent-id" value={agentId} readOnly className="font-mono text-sm bg-muted" />
                            <Button variant="outline" size="icon" onClick={copyAgentId} className="shrink-0 bg-transparent">
                                <Copy className="h-4 w-4" />
                            </Button>
                        </div>
                        <p className="text-sm text-muted-foreground">This is your unique agent identifier</p>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="agent-name">Agent Name</Label>
                        <p className="font-bold">{agent?.name}</p>
                        <p className="text-sm text-muted-foreground">This name will be displayed to users</p>
                    </div>

                    {/* Agent Image */}
                    <div className="space-y-4">
                        <Label>Agent Image</Label>
                        <div className="flex items-center space-x-4">
                            <Avatar className="size-10">
                                <AvatarImage src={agent?.image || "/logo.png"} alt="Agent" />
                            </Avatar>
                            <div className="space-y-2">
                                {(plan != 'FREE') ?
                                    <UploadButton
                                        // className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded transition-colors"
                                        appearance={{
                                            button: {
                                                background: "white",
                                                color: "black",
                                                padding: "12px 24px",
                                                borderRadius: "8px",
                                                fontSize: "16px",
                                                fontWeight: "500",
                                                border: "1px solid #e5e7eb",
                                                cursor: "pointer",
                                                transition: "all 0.3s ease",
                                                boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
                                            },
                                            container: {
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                margin: "20px 0",
                                            },
                                            allowedContent: {
                                                color: "#6b7280",
                                                fontSize: "14px",
                                                marginTop: "8px",
                                            },
                                        }}
                                        endpoint="imageUploader"
                                        onClientUploadComplete={async (res) => {
                                            // Do something with the response
                                            console.log("Files: ", res);
                                            const img = await updateAgentImage(agentId as string, res[0].ufsUrl)
                                            toast.success("Image uploaded successfully")

                                            // alert("Upload Completed");
                                        }}
                                        onUploadError={(error: Error) => {
                                            // Do something with the error.
                                            alert(`ERROR! ${error.message}`);
                                        }}
                                    />
                                    : <p className="bg-yellow-200 text-sm py-1 px-2 rounded-md flex justify-center items-center gap-x-1"><TriangleAlert className="size-4" />To upload an image, please upgrade to a PRO or ENTERPRISE plan.</p>
                                }
                            </div>
                        </div>

                    </div>
                </CardContent>
            </Card>

            {/* Actions */}
            {/* <Card>
                <CardHeader>
                    <CardTitle className="text-red-600 font-semibold">Delete agent</CardTitle>
                    <CardDescription>Once you delete your agent, this action cannot be undone.
                        All your uploaded data will be permanently deleted. Please make sure you want to proceed.</CardDescription>
                </CardHeader>
                <CardContent className="flex items-center justify-between">
                    <Button onClick={handleSave} className="flex items-center space-x-2">
                        <Save className="h-4 w-4" />
                        <span>Save Changes</span>
                    </Button>

                    <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button variant="destructive" className="flex items-center space-x-2">
                                <Trash2 className="h-4 w-4" />
                                <span>Delete Agent</span>
                            </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    This action cannot be undone. This will permanently delete the agent and remove all
                                    associated data.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction
                                    onClick={handleDelete}
                                    className="bg-destructive text-white hover:bg-destructive/90"
                                >
                                    Delete Agent
                                </AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </CardContent>
            </Card> */}
        </div>
    )
}
