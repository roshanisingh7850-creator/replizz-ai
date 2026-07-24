"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { X, MessageCircle, SendHorizonal, Loader2, ArrowDown, Minimize2, Maximize2 } from "lucide-react"
import { toast } from "sonner"
import { formatMarkdown } from "@/lib/utils"
import { getAgentbyId, getUserPlanByAgentId } from "@/actions/agent/queries"

interface ChatBotProps {
  className?: string
  position?: "bottom-right" | "bottom-left" | "top-right" | "top-left"
  isEmbedded?: boolean
  chatId: string
  agentId: string
}

type Agent = {
  id: string;
  name: string;
  image?: string | null;
  url: string;
};

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

export default function ChatBot({
  className = "",
  position = "bottom-right",
  isEmbedded = true,
  chatId,
  agentId
}: ChatBotProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [plan, setPlan] = useState('')
  const [hasLoaded, setHasLoaded] = useState(false);
  const [showScrollDown, setShowScrollDown] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const fetchMessages = async () => {
      const res = await fetch(`/api/chat?chatId=${chatId}`);
      const data = await res.json();

      if (!data || data.length === 0) {
        setMessages([
          {
            id: "welcome",
            role: "assistant",
            content: "Welcome! How can I help you today?",
          },
        ]);
      } else {
        setMessages(data);
      }
      setHasLoaded(true);
    };

    fetchMessages();
  }, [chatId]);

  const [isOpen, setIsOpen] = useState(false);
  const [isFullScreen, setIsFullScreen] = useState(false)
  const [agent, setAgent] = useState<Agent | null>(null);
  const [agentLoading, setAgentLoading] = useState(false)
  const [planLoading, setPlanLoading] = useState(false)

  const positionClasses = {
    "bottom-right": "bottom-4 right-4",
    "bottom-left": "bottom-4 left-4",
    "top-right": "top-4 right-4",
    "top-left": "top-4 left-4",
  };

  useEffect(() => {
    if (hasLoaded && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, hasLoaded]);

  useEffect(() => {
    const fetchAgent = async () => {
      setAgentLoading(true)
      const res = await getAgentbyId(agentId as string);
      setAgent(res);
      setAgentLoading(false)
    };

    fetchAgent();
  }, [agentId])

  useEffect(() => {
    const fetchPlan = async () => {
      setPlanLoading(true)
      const res = await getUserPlanByAgentId(agentId as string);
      if (res) {
        setPlan(res.plan);
      }
      setPlanLoading(false)
    };

    fetchPlan();
  }, [agentId]);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    const nearBottom = target.scrollHeight - target.scrollTop - target.clientHeight < 80;
    setShowScrollDown(!nearBottom);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput("");
    setIsLoading(true);

    // Create assistant message placeholder
    const assistantMessageId = (Date.now() + 1).toString();
    const assistantMessage: Message = {
      id: assistantMessageId,
      role: "assistant",
      content: "",
    };
    setMessages([...newMessages, assistantMessage]);

    try {
      abortControllerRef.current = new AbortController();
      
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: newMessages,
          chatId,
          agentId,
        }),
        signal: abortControllerRef.current.signal,
      });

      if (!response.ok) {
        const errorData = await response.json();
        if (errorData?.type === "OUT_OF_CREDITS") {
          toast.error("This website has run out of credits. Please contact the site owner.");
        } else {
          toast.error(errorData?.message || "An unexpected error occurred. Please try again.");
        }
        setMessages(newMessages);
        return;
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (!reader) {
        throw new Error("No reader available");
      }

      let fullText = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        fullText += chunk;

        // Update the assistant message with accumulated text
        setMessages((prev) => {
          const updated = [...prev];
          const lastMsg = updated[updated.length - 1];
          if (lastMsg.role === "assistant") {
            lastMsg.content = fullText;
          }
          return updated;
        });
      }
    } catch (error: any) {
      if (error.name === 'AbortError') {
        console.log('Request aborted');
      } else {
        console.error("Error:", error);
        toast.error("An error occurred while sending the message.");
        setMessages(newMessages);
      }
    } finally {
      setIsLoading(false);
      abortControllerRef.current = null;
    }
  };

  if (isEmbedded) {
    return (
      <div className="fixed bottom-4 bg-transparent right-4 z-50">
        {!isOpen ? (
          <Button
            onClick={() => {
              setIsOpen(true);
              window.parent.postMessage({ type: "openChat" }, "*");
            }}
            className="rounded-full w-14 h-14 hover:shadow-xl transition-all duration-200"
          >
            <MessageCircle className="size-6" />
          </Button>
        ) : (
          <div className={`${isFullScreen ? "fixed inset-0 m-0 p-0" : "w-80 h-96"} bg-white border border-gray-200 flex flex-col overflow-hidden rounded-2xl relative transition-all duration-300`}>
            <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-gray-50">
              <div className="flex items-center gap-3">
                <img src={agent?.image || '/logo.png'} className="size-9" />
                <span className="text-sm font-medium text-gray-700">{agent?.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  className=" h-8 w-8 hidden md:block"
                  onClick={() => setIsFullScreen((prev) => !prev)}
                >
                  {isFullScreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-gray-400 h-8 w-8"
                  onClick={() => {
                    setIsOpen(false)
                    window.parent.postMessage({ type: "closeChat" }, "*");
                  }}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {!hasLoaded ? (
              <div className="flex flex-1 items-center justify-center bg-white">
                <Loader2 className="animate-spin text-gray-400 w-6 h-6" />
              </div>
            ) : (
              <div
                ref={scrollContainerRef}
                onScroll={handleScroll}
                className="flex-1 overflow-y-auto p-4 space-y-3 bg-white relative"
              >
                {messages.map((message) => (
                  <div key={message.id}>
                    {message.role === "assistant" ? (
                      <div className="flex justify-start">
                        <div className="max-w-[85%] bg-gray-50 rounded-2xl rounded-tl-md px-3 py-2">
                          <div
                            className="text-gray-800 text-sm leading-relaxed"
                            dangerouslySetInnerHTML={{ __html: formatMarkdown(message.content) }}
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="flex justify-end">
                        <div className="max-w-[85%] bg-gray-200 rounded-2xl rounded-tr-md px-3 py-2">
                          <p className="text-gray-800 text-xs leading-relaxed">{message.content}</p>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-gray-50 rounded-2xl rounded-tl-md px-3 py-2">
                      <div className="flex space-x-1">
                        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" />
                        <div
                          className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"
                          style={{ animationDelay: "0.1s" }}
                        />
                        <div
                          className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"
                          style={{ animationDelay: "0.2s" }}
                        />
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            )}

            {showScrollDown && (
              <button
                onClick={scrollToBottom}
                className="absolute bottom-20 right-4 z-20 bg-white border border-gray-300 shadow-md rounded-full p-2 hover:bg-gray-100"
              >
                <ArrowDown className="w-4 h-4 text-gray-600" />
              </button>
            )}

            <div className="p-3 border-t border-gray-100 bg-gray-50">
              <form onSubmit={handleSubmit} className="flex gap-2">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type your message..."
                  className="flex-1 rounded-full border-gray-200 px-3 py-1.5 text-xs focus:border-gray-300 focus:ring-0 h-8"
                  disabled={isLoading}
                />
                <Button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  size="sm"
                  className="rounded-full px-4 bg-gray-900 hover:bg-gray-800 h-8 text-xs"
                >
                  <SendHorizonal />
                </Button>
              </form>
              {!planLoading && plan != "ENTERPRISE" && (
                <a
                  href="https://replizz-ai.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] text-gray-500 mt-1.5 text-center block"
                >
                  Powered by Replizz-AI
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  return null;
}