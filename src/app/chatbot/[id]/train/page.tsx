"use client"
import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { FileText, MessageSquare, Upload, Trash2, Plus, Database, FileIcon, Link2, Loader2 } from "lucide-react"
import { Progress } from "@/components/ui/progress"
import PdfUploader from '@/components/global/PdfUploader'
import { redirect, useParams } from "next/navigation"
import { toast } from "sonner"
import { deleteSource, trainAgent } from "@/actions/agent/queries"
import { getSources, getUserPlan } from "@/actions/user/queries"
import { getTrainingLimit } from "@/lib/utils"
import { useSession } from "next-auth/react"

interface TrainingSource {
    id: string
    type: "file" | "text" | "qa"
    title: string
    content: string
    size: number
    metadata?: {
        filename?: string
        filetype?: string
        url?: string
        question?: string
        answer?: string
    }
}

export default function Page() {
    const [sources, setSources] = useState<TrainingSource[]>([])
    const [dbSources, setDbSources] = useState<TrainingSource[]>([]);
    const [plan, setPlan] = useState('')
    const [newSources, setNewSources] = useState<TrainingSource[]>([]);
    const [textInput, setTextInput] = useState("")
    const [textTitle, setTextTitle] = useState("")
    const [question, setQuestion] = useState("")
    const [answer, setAnswer] = useState("")
    const [loading, setLoading] = useState(false)
    const params = useParams()
    const agentId = String(params.id)
    // const { data: session } = useSession()
    // if (!session) {
    //     return redirect('/')
    // }
    // const [selectedSource, setSelectedSource] = useState<TrainingSource | null>(null)

    useEffect(() => {
        const fetchSources = async () => {
            try {
                const res = await getSources(agentId);
                setDbSources(res);
                setSources(res);
            } catch (err) {
                console.error("Failed to fetch sources:", err);
            }
        };

        fetchSources();
    }, [agentId]);

    useEffect(() => {
        const fetchPlan = async () => {
            const res = await getUserPlan();
            setPlan(res.plan);
        };

        fetchPlan();
    }, []);

    // console.log(plan)

    const TRAINING_LIMIT = getTrainingLimit(plan);

    const getProgressPercentage = () => {
        const totalSize = getTotalSize()
        return Math.min((totalSize / TRAINING_LIMIT) * 100, 100)
    }

    const startTrainAgent = async () => {
        try {
            if (newSources.length === 0) {
                toast.info("No new sources to train");
                return;
            }
            setLoading(true)
            const res = await trainAgent(agentId, newSources);
            console.log(res.message);
            toast.success("Agent trained successfully");
        } catch (error) {
            toast.error("There was some error on our side")
        } finally {
            setLoading(false)
            setNewSources([]);
        }
    }

    const getTotalSize = () => {
        return sources.reduce((total, source) => total + source.size, 0)
    }

    const formatSize = (bytes: number) => {
        if (bytes === 0) return "0 B"
        const k = 1024
        const sizes = ["B", "KB", "MB", "GB"]
        const i = Math.floor(Math.log(bytes) / Math.log(k))
        return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
    }

    const addTextSource = () => {
        if (!textInput.trim() || !textTitle.trim()) return

        const content = `Title: ${textTitle}\nContent: ${textInput}`
        const newSource: TrainingSource = {
            id: Date.now().toString(),
            type: "text",
            title: textTitle,
            content: content,
            size: new Blob([textInput]).size,
        }

        setSources((prev) => [...prev, newSource]);
        setNewSources((prev) => [...prev, newSource]);
        setTextInput("")
        setTextTitle("")
    }

    const addQASource = () => {
        if (!question.trim() || !answer.trim()) return

        const content = `Question: ${question}\nAnswer: ${answer}`
        const newSource: TrainingSource = {
            id: Date.now().toString(),
            type: "qa",
            title: `Q&A: ${question.substring(0, 50)}...`,
            content,
            size: new Blob([content]).size,
            metadata: { question, answer },
        }

        setSources((prev) => [...prev, newSource]);
        setNewSources((prev) => [...prev, newSource]);
        setQuestion("")
        setAnswer("")
    }

    const handleFileUpload = (result: {
        filename: string;
        text: string;
        size: number;
        fileType: string;
    }) => {
        const newSource: TrainingSource = {
            id: Date.now().toString() + Math.random(),
            type: "file",
            title: result.filename,
            content: result.text,
            size: result.size,
            metadata: { filename: result.filename },
        };
        setSources((prev) => [...prev, newSource]);
        setNewSources((prev) => [...prev, newSource]);
    };


    const removeSource = async (id: string, type: "file" | "text" | "qa") => {
        try {
            setSources((prev) => prev.filter((s) => s.id !== id));
            if (newSources.some((s) => s.id === id)) {
                setNewSources((prev) => prev.filter((s) => s.id !== id));
                // console.log("Removed local (not yet uploaded) source:", id);
                return;
            }
            if (dbSources.some((s) => s.id === id)) {
                await deleteSource(id, type);
                setDbSources((prev) => prev.filter((s) => s.id !== id));
                // console.log("Removed DB source:", id);
            }

        } catch (error) {
            console.error("Failed to delete source:", error);
        }
    };



    return (
        <div className="container mx-auto p-6 max-w-7xl">
            <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2">AI Agent Training</h1>
                <p className="text-muted-foreground">
                    Add various sources to train your AI agent with files, text, websites, and Q&A pairs.
                </p>
            </div>

            <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    {/* Sources Overview Sidebar - Hidden on mobile, shown on md+ */}
                    <div className="hidden md:block md:col-span-1">
                        <Card className="sticky top-6">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Database className="h-5 w-5" />
                                    Training Sources
                                </CardTitle>
                                <CardDescription className="space-y-3">
                                    <div className="flex justify-between text-sm">
                                        <span>{sources.length} sources</span>
                                        <span>
                                            {formatSize(getTotalSize())} / {formatSize(TRAINING_LIMIT)}
                                        </span>
                                    </div>
                                    <Progress
                                        value={getProgressPercentage()}
                                        className={`h-2 ${getTotalSize() > TRAINING_LIMIT ? "bg-red-100" : ""}`}
                                    />
                                    <div className="flex justify-between text-xs text-muted-foreground">
                                        <span>{getProgressPercentage().toFixed(1)}% used</span>
                                        {getTotalSize() > TRAINING_LIMIT && (
                                            <span className="text-red-500 font-medium">Limit exceeded!</span>
                                        )}
                                    </div>
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="pt-4 border-t">
                                    <Button
                                        onClick={startTrainAgent}
                                        className="w-full"
                                        disabled={newSources.length === 0 || getTotalSize() > TRAINING_LIMIT}
                                        variant={getTotalSize() > TRAINING_LIMIT ? "destructive" : "default"}
                                    >
                                        <Database className="h-4 w-4 mr-2" />
                                        {getTotalSize() > TRAINING_LIMIT ? "Training Limit Exceeded" : loading ? <Loader2 className="animate-spin size-4" /> : 'Train Agent'}
                                    </Button>
                                    {getTotalSize() > TRAINING_LIMIT && (
                                        <p className="text-xs text-red-500 mt-2 text-center">Please reduce data size to under 500KB</p>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Main Content Area */}
                    <div className="col-span-1 md:col-span-3">
                        <Tabs defaultValue="files" className="w-full">
                            <TabsList className="grid w-full grid-cols-3">
                                <TabsTrigger value="files" className="flex items-center gap-2">
                                    <Upload className="h-4 w-4" />
                                    Files ({sources.filter((s) => s.type === "file").length})
                                </TabsTrigger>
                                <TabsTrigger value="text" className="flex items-center gap-2">
                                    <FileText className="h-4 w-4" />
                                    Text ({sources.filter((s) => s.type === "text").length})
                                </TabsTrigger>
                                <TabsTrigger value="qa" className="flex items-center gap-2">
                                    <MessageSquare className="h-4 w-4" />
                                    Q&A ({sources.filter((s) => s.type === "qa").length})
                                </TabsTrigger>
                            </TabsList>

                            <TabsContent value="files" className="space-y-4">
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Upload Files</CardTitle>
                                        <CardDescription>
                                            Upload text files, documents, or any readable content for training.
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <PdfUploader onFileProcessed={handleFileUpload} />
                                    </CardContent>
                                </Card>

                                {/* File Sources */}
                                {sources.filter((s) => s.type === "file").length > 0 && (
                                    <Card>
                                        <CardHeader>
                                            <CardTitle>Uploaded Files</CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            <div className="space-y-3">
                                                {sources
                                                    .filter((s) => s.type === "file")
                                                    .map((source) => (
                                                        <div key={source.id} className="flex items-start gap-3 p-3 rounded-lg border bg-card">
                                                            <FileIcon className="h-5 w-5 mt-1 flex-shrink-0" />
                                                            <div className="flex-1 min-w-0">
                                                                <p className="font-medium">{source.title}</p>
                                                                <p className="text-sm text-muted-foreground">
                                                                    {formatSize(source.size)}
                                                                </p>
                                                            </div>
                                                            <div className="flex items-center gap-1">
                                                                <Dialog>

                                                                    <DialogContent className="max-w-2xl">
                                                                        <DialogHeader>
                                                                            <DialogTitle className="flex items-center gap-2">
                                                                                <FileIcon className="h-4 w-4" />
                                                                                {source.title}
                                                                            </DialogTitle>
                                                                            <DialogDescription>
                                                                                {formatSize(source.size)}
                                                                            </DialogDescription>
                                                                        </DialogHeader>
                                                                        <ScrollArea className="max-h-[400px] mt-4">
                                                                            <pre className="whitespace-pre-wrap text-sm bg-muted p-4 rounded-lg">
                                                                                {source.content}
                                                                            </pre>
                                                                        </ScrollArea>
                                                                    </DialogContent>
                                                                </Dialog>
                                                                <Button
                                                                    variant="ghost"
                                                                    size="sm"
                                                                    className="text-destructive hover:text-destructive"
                                                                    onClick={() => removeSource(source.id, "file")}
                                                                >
                                                                    <Trash2 className="h-4 w-4" />
                                                                </Button>
                                                            </div>
                                                        </div>
                                                    ))}
                                            </div>
                                        </CardContent>
                                    </Card>
                                )}
                            </TabsContent>
                            <TabsContent value="text" className="space-y-4">
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Add Text Content</CardTitle>
                                        <CardDescription>Directly input text content for training your AI agent.</CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="text-title">Title</Label>
                                            <Input
                                                id="text-title"
                                                placeholder="Enter a title for this content..."
                                                value={textTitle}
                                                onChange={(e) => setTextTitle(e.target.value)}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="text-content">Content</Label>
                                            <Textarea
                                                id="text-content"
                                                placeholder="Enter your training content here..."
                                                className="min-h-[100px]"
                                                value={textInput}
                                                onChange={(e) => setTextInput(e.target.value)}
                                            />
                                        </div>
                                        <Button onClick={addTextSource} className="w-full">
                                            <Plus className="h-4 w-4 mr-2" />
                                            Add Text Content
                                        </Button>
                                    </CardContent>
                                </Card>

                                {/* Text Sources */}
                                {sources.filter((s) => s.type === "text").length > 0 && (
                                    <Card>
                                        <CardHeader>
                                            <CardTitle>Added Text Content</CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            <div className="space-y-3">
                                                {sources
                                                    .filter((s) => s.type === "text")
                                                    .map((source) => (
                                                        <div key={source.id} className="flex items-start gap-3 p-3 rounded-lg border bg-card">
                                                            <FileText className="h-5 w-5 mt-1 flex-shrink-0" />
                                                            <div className="flex-1 min-w-0">
                                                                <p className="font-medium">{source.title}</p>
                                                                <p className="text-sm text-muted-foreground">
                                                                    {formatSize(source.size)}
                                                                </p>
                                                            </div>
                                                            <div className="flex items-center gap-1">
                                                                <Dialog>

                                                                    <DialogContent className="max-w-2xl">
                                                                        <DialogHeader>
                                                                            <DialogTitle className="flex items-center gap-2">
                                                                                <FileText className="h-4 w-4" />
                                                                                {source.title}
                                                                            </DialogTitle>
                                                                            <DialogDescription>
                                                                                {formatSize(source.size)}
                                                                            </DialogDescription>
                                                                        </DialogHeader>
                                                                        <ScrollArea className="max-h-[400px] mt-4">
                                                                            <pre className="whitespace-pre-wrap text-sm bg-muted p-4 rounded-lg">
                                                                                {source.content}
                                                                            </pre>
                                                                        </ScrollArea>
                                                                    </DialogContent>
                                                                </Dialog>
                                                                <Button
                                                                    variant="ghost"
                                                                    size="sm"
                                                                    className="text-destructive hover:text-destructive"
                                                                    onClick={() => removeSource(source.id, "text")}
                                                                >
                                                                    <Trash2 className="h-4 w-4" />
                                                                </Button>
                                                            </div>
                                                        </div>
                                                    ))}
                                            </div>
                                        </CardContent>
                                    </Card>
                                )}
                            </TabsContent>
                            <TabsContent value="qa" className="space-y-4">
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Add Q&A Pairs</CardTitle>
                                        <CardDescription>
                                            Create question and answer pairs to train your AI agent on specific responses.
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="question">Question</Label>
                                            <Input
                                                id="question"
                                                placeholder="Enter the question..."
                                                value={question}
                                                onChange={(e) => setQuestion(e.target.value)}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="answer">Answer</Label>
                                            <Textarea
                                                id="answer"
                                                placeholder="Enter the expected answer..."
                                                className="min-h-[100px]"
                                                value={answer}
                                                onChange={(e) => setAnswer(e.target.value)}
                                            />
                                        </div>
                                        <Button onClick={addQASource} className="w-full">
                                            <Plus className="h-4 w-4 mr-2" />
                                            Add Q&A Pair
                                        </Button>
                                    </CardContent>
                                </Card>
                                {/* Q&A Sources */}
                                {sources.filter((s) => s.type === "qa").length > 0 && (
                                    <Card>
                                        <CardHeader>
                                            <CardTitle>Added Q&A Pairs</CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            <div className="space-y-3">
                                                {sources
                                                    .filter((s) => s.type === "qa")
                                                    .map((source) => (
                                                        <div key={source.id} className="flex items-start gap-3 p-3 rounded-lg border bg-card">
                                                            <MessageSquare className="h-5 w-5 mt-1 flex-shrink-0" />
                                                            <div className="flex-1 min-w-0">
                                                                <p className="font-medium">{source.title}</p>
                                                                <p className="text-sm text-muted-foreground">
                                                                    {formatSize(source.size)}
                                                                </p>
                                                            </div>
                                                            <div className="flex items-center gap-1">
                                                                <Dialog>
                                                                    <DialogContent className="max-w-2xl">
                                                                        <DialogHeader>
                                                                            <DialogTitle className="flex items-center gap-2">
                                                                                <MessageSquare className="h-4 w-4" />
                                                                                {source.title}
                                                                            </DialogTitle>
                                                                            <DialogDescription>
                                                                                {formatSize(source.size)}
                                                                            </DialogDescription>
                                                                        </DialogHeader>
                                                                        <ScrollArea className="max-h-[400px] mt-4">
                                                                            <pre className="whitespace-pre-wrap text-sm bg-muted p-4 rounded-lg">
                                                                                {source.content}
                                                                            </pre>
                                                                        </ScrollArea>
                                                                    </DialogContent>
                                                                </Dialog>
                                                                <Button
                                                                    variant="ghost"
                                                                    size="sm"
                                                                    className="text-destructive hover:text-destructive"
                                                                    onClick={() => removeSource(source.id, "qa")}
                                                                >
                                                                    <Trash2 className="h-4 w-4" />
                                                                </Button>
                                                            </div>
                                                        </div>
                                                    ))}
                                            </div>
                                        </CardContent>
                                    </Card>
                                )}
                            </TabsContent>
                        </Tabs>
                    </div>

                    {/* Training Sources Overview - Only shown on mobile */}
                    <div className="block md:hidden col-span-1">
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Database className="h-5 w-5" />
                                    Training Overview
                                </CardTitle>
                                <CardDescription className="space-y-3">
                                    <div className="flex justify-between text-sm">
                                        <span>{sources.length} total sources</span>
                                        <span>
                                            {formatSize(getTotalSize())} / {formatSize(TRAINING_LIMIT)}
                                        </span>
                                    </div>
                                    <Progress
                                        value={getProgressPercentage()}
                                        className={`h-2 ${getTotalSize() > TRAINING_LIMIT ? "bg-red-100" : ""}`}
                                    />
                                    <div className="flex justify-between text-xs text-muted-foreground">
                                        <span>{getProgressPercentage().toFixed(1)}% used</span>
                                        {getTotalSize() > TRAINING_LIMIT && (
                                            <span className="text-red-500 font-medium">Limit exceeded!</span>
                                        )}
                                    </div>
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Button
                                    onClick={startTrainAgent}
                                    className="w-full"
                                    disabled={newSources.length === 0 || getTotalSize() > TRAINING_LIMIT}
                                    variant={getTotalSize() > TRAINING_LIMIT ? "destructive" : "default"}
                                >
                                    <Database className="h-4 w-4 mr-2" />
                                    {getTotalSize() > TRAINING_LIMIT ? "Training Limit Exceeded" : loading ? <Loader2 className="animate-spin size-4" /> : 'Train Agent'}
                                </Button>
                                {getTotalSize() > TRAINING_LIMIT && (
                                    <p className="text-xs text-red-500 mt-2 text-center">Please reduce data size to under 500KB</p>
                                )}
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    )
}