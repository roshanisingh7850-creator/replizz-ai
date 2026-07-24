"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { CreditCard, Zap, Crown, Building2, TrendingUp, Calendar, ArrowUpRight, Check, Loader2 } from "lucide-react"
import { getUsageMetrics } from "@/actions/user/queries"
import PricingComponent from "@/components/global/Pricing"
import Link from "next/link"
import SimplePricing from "@/components/global/PricingComponent"

// Mock user data - in a real app, this would come from your backend
const userData = {
    plan: "free", // 'free', 'pro', 'enterprise'
    totalCredits: 1000,
    usedCredits: 750,
    billingCycle: "monthly",
    nextBillingDate: "2024-02-15",
    usageHistory: [
        { date: "2024-01-01", credits: 50 },
        { date: "2024-01-02", credits: 120 },
        { date: "2024-01-03", credits: 80 },
        { date: "2024-01-04", credits: 200 },
        { date: "2024-01-05", credits: 150 },
        { date: "2024-01-06", credits: 100 },
        { date: "2024-01-07", credits: 50 },
    ],
}

const planFeatures = {
    free: {
        name: "Free",
        credits: "1,000",
        price: "$0",
        icon: Zap,
        color: "bg-gray-100 text-gray-800",
        features: ["1,000 credits/month", "Basic chatbot", "Email support", "Community access"],
    },
    pro: {
        name: "Pro",
        credits: "10,000",
        price: "$29",
        icon: Crown,
        color: "bg-blue-100 text-blue-800",
        features: [
            "10,000 credits/month",
            "Advanced chatbot",
            "Priority support",
            "Custom integrations",
            "Analytics dashboard",
        ],
    },
    enterprise: {
        name: "Enterprise",
        credits: "Unlimited",
        price: "Custom",
        icon: Building2,
        color: "bg-purple-100 text-purple-800",
        features: [
            "Unlimited credits",
            "Custom AI models",
            "Dedicated support",
            "SLA guarantee",
            "Advanced security",
            "Custom integrations",
        ],
    },
}

export default function ChatbotUsagePage() {
    const [currentPlan, setCurrentPlan] = useState(userData.plan)
    const [usage, setUsage] = useState<{ credits: number; creditsUsed: number; plan: string } | null>(null);

    const getCurrentPlanInfo = () => planFeatures[currentPlan as keyof typeof planFeatures]
    const currentPlanInfo = getCurrentPlanInfo()

    useEffect(() => {
        const fetchUsage = async () => {
            try {
                const res = await getUsageMetrics();
                setUsage(res);
            } catch (err) {
                console.error("Error fetching usage metrics:", err);
            }
        };

        fetchUsage();
    }, []);

    console.log(usage,"From usage")

    if (!usage) return <div className="flex justify-center items-center min-h-[80vh]"><Loader2 className="animate-spin size-10" /></div>

    return (
        <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto space-y-6">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Chatbot Usage</h1>
                        <p className="text-gray-600 mt-1">Monitor your credit usage and manage your plan</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Badge className={currentPlanInfo.color}>
                            <currentPlanInfo.icon className="w-4 h-4 mr-1" />
                            {usage.plan} Plan
                        </Badge>
                    </div>
                </div>

                {/* Usage Overview */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Credits</CardTitle>
                            <CreditCard className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{usage.credits}</div>
                            <p className="text-xs text-muted-foreground">Total Credits</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Credits Used</CardTitle>
                            <TrendingUp className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{usage.creditsUsed}</div>
                            <p className="text-xs text-muted-foreground">{(usage.creditsUsed / usage.credits) * 100}% of total credits</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Remaining</CardTitle>
                            <Zap className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{usage.credits - usage.creditsUsed}</div>
                            <p className="text-xs text-muted-foreground">Credits left</p>
                        </CardContent>
                    </Card>

                </div>

                {/* Usage Progress */}
                <Card>
                    <CardHeader>
                        <CardTitle>Credit Usage</CardTitle>
                        <CardDescription>Your current usage for this billing cycle</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span>Used: {usage.creditsUsed} credits</span>
                                <span>Total: {usage.credits} credits</span>
                            </div>
                            <Progress value={(usage.creditsUsed / usage.credits) * 100} className="h-3" />
                        </div>
                        {((usage.creditsUsed / usage.credits) * 100) > 80 && (
                            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                                    <p className="text-sm text-yellow-800">
                                        You've used {(usage.creditsUsed / usage.credits) * 100}% of your credits. Consider upgrading to avoid service
                                        interruption.
                                    </p>
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Plan Comparison */}
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-bold text-gray-900">Choose Your Plan</h2>
                    </div>

                    <SimplePricing/>
                </div>
                <h1 className="text-center mt-8 text-sm mx-4 md:mx-16 text-gray-500">We do not have an integrated payment gateway at the moment, so you will be redirected to a Google Form to purchase a plan. Payment can be made via bank transfer, UPI, or crypto.</h1>
                <h1 className="text-center mt-5 text-sm text-gray-500">Have a doubt? Talk to me on <a href="https://wa.me/+916001612673" target="_blank" rel="noopener noreferrer" className="text-blue-500">WhatsApp.</a></h1>
            </div>
        </div>
    )
}
