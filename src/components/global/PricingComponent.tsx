'use client';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import NumberFlow from '@number-flow/react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Sparkles, ArrowRight, Check, Star, Zap, Shield } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const plans = [
    {
        id: 'hobby',
        name: 'Hobby',
        icon: Star,
        price: {
            monthly: { inr: 0, usd: 0 },
            yearly: { inr: 0, usd: 0 },
        },
        description:
            'The perfect starting place for your web app or personal project.',
        features: {
            monthly: [
                "AI-powered assistant",
                "100 AI message credits",
                "1 AI Agent",
                "500 KB agent training",
                "Integration with your website",
            ],
            yearly: [
                "AI-powered assistant",
                "100 AI message credits",
                "1 AI Agent",
                "500 KB agent training",
                "Integration with your website",
            ],
        },
        cta: 'Get started for free',
    },
    {
        id: 'pro',
        name: 'Pro',
        icon: Zap,
        price: {
            monthly: { inr: 399, usd: 5 },
            yearly: { inr: 4499, usd: 58 },
        },
        description: 'Everything you need to build and scale your business.',
        features: {
            monthly: [
                "AI-powered assistant",
                "1,000 AI message credits",
                "3 AI Agent",
                "10 MB agent training",
                "Integration with your website",
                "Priority Support"
            ],
            yearly: [
                "AI-powered assistant",
                "12,000 AI message credits",
                "3 AI Agent",
                "10 MB agent training",
                "Integration with your website",
                "Priority Support"
            ],
        },
        cta: 'Subscribe to Pro',
        popular: true,
    },
    {
        id: 'enterprise',
        name: 'Enterprise',
        icon: Shield,
        price: {
            monthly: { inr: 599, usd: 7.5 },
            yearly: { inr: 6999, usd: 85 },
        },
        description: 'Critical security, performance, observability and support.',
        features: {
            monthly: [
                "AI-powered assistant",
                "3,000 AI message credits",
                "5 AI Agent",
                "30 MB agent training",
                "Integration with your website",
                "Credits rollover",
                "Completely white labelled",
                "Priority Support",
            ],
            yearly: [
                "AI-powered assistant",
                "36,000 AI message credits",
                "5 AI Agent",
                "30 MB agent training",
                "Integration with your website",
                "Credits rollover",
                "Completely white labelled",
                "Priority Support",
            ],
        },
        cta: 'Subscribe to Enterprise',
    },
];

export default function SimplePricing() {
    const [frequency, setFrequency] = useState<string>('monthly');
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <div id='pricing' className="not-prose relative flex w-full flex-col gap-16 overflow-hidden px-4 py-20 text-center sm:px-8">
            <div className="flex flex-col items-center justify-center gap-8">
                <motion.h1
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-2xl md:text-4xl font-bold sm:text-5xl"
                >
                    Pick the perfect plan for your needs
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                >
                    <Tabs
                        defaultValue={frequency}
                        onValueChange={setFrequency}
                        className="inline-block rounded-full bg-muted/30 p-1 shadow-sm"
                    >
                        <TabsList className="bg-transparent">
                            <TabsTrigger
                                value="monthly"
                                className="rounded-full transition-all duration-300 data-[state=active]:bg-background data-[state=active]:shadow-sm"
                            >
                                Monthly
                            </TabsTrigger>
                            <TabsTrigger
                                value="yearly"
                                className="rounded-full transition-all duration-300 data-[state=active]:bg-background data-[state=active]:shadow-sm"
                            >
                                Yearly
                            </TabsTrigger>
                        </TabsList>
                    </Tabs>
                </motion.div>

                <div className="mt-8 grid w-full max-w-6xl grid-cols-1 gap-6 md:grid-cols-3">
                    {plans.map((plan:any, index:any) => (
                        <motion.div
                            key={plan.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="flex"
                        >
                            <Card
                                className={cn(
                                    'relative h-full w-full bg-secondary/20 text-left transition-all duration-300 hover:shadow-lg',
                                    plan.popular
                                        ? 'shadow-md ring-2 ring-primary/50 dark:shadow-primary/10'
                                        : 'hover:border-primary/30',
                                    plan.popular &&
                                    'bg-gradient-to-b from-primary/[0.03] to-transparent',
                                )}
                            >
                                {plan.popular && (
                                    <div className="absolute -top-3 left-0 right-0 mx-auto w-fit">
                                        <Badge className="rounded-full bg-primary px-4 py-1 text-primary-foreground shadow-sm">
                                            <Sparkles className="mr-1 h-3.5 w-3.5" />
                                            Popular
                                        </Badge>
                                    </div>
                                )}
                                <CardHeader className={cn('pb-4', plan.popular && 'pt-8')}>
                                    <div className="flex items-center gap-2">
                                        <div
                                            className={cn(
                                                'flex h-8 w-8 items-center justify-center rounded-full',
                                                plan.popular
                                                    ? 'bg-primary/10 text-primary'
                                                    : 'bg-secondary text-foreground',
                                            )}
                                        >
                                            <plan.icon className="h-4 w-4" />
                                        </div>
                                        <CardTitle
                                            className={cn(
                                                'text-xl font-bold',
                                                plan.popular && 'text-primary',
                                            )}
                                        >
                                            {plan.name}
                                        </CardTitle>
                                    </div>
                                    <CardDescription className="mt-3 space-y-2">
                                        <p className="text-sm">{plan.description}</p>
                                        <div className="pt-2">
                                            <div className="flex items-baseline text-3xl font-bold">
                                                ₹{plan.price[frequency].inr}
                                                <span className="mx-1 text-lg text-muted-foreground">/</span>
                                                ${plan.price[frequency].usd}
                                                <span className="ml-1 text-sm text-muted-foreground">
                                                    {frequency}
                                                </span>
                                            </div>
                                        </div>
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="grid gap-3 pb-6">
                                    {plan.features[frequency].map((feature:any, index:any) => (
                                        <motion.div
                                            key={index}
                                            initial={{ opacity: 0, x: -5 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ duration: 0.3, delay: 0.5 + index * 0.05 }}
                                            className="flex items-center gap-2 text-sm"
                                        >
                                            <div
                                                className={cn(
                                                    'flex h-5 w-5 items-center justify-center rounded-full',
                                                    plan.popular
                                                        ? 'bg-primary/10 text-primary'
                                                        : 'bg-secondary text-secondary-foreground',
                                                )}
                                            >
                                                <Check className="h-3.5 w-3.5" />
                                            </div>
                                            <span
                                                className={
                                                    plan.popular
                                                        ? 'text-foreground'
                                                        : 'text-muted-foreground'
                                                }
                                            >
                                                {feature}
                                            </span>
                                        </motion.div>
                                    ))}
                                </CardContent>
                                <CardFooter>
                                    <Link
                                    className='w-full'
                                        href={
                                            plan.price[frequency].inr === 0 || plan.cta.toLowerCase().includes('free')
                                                ? '/get-started'
                                                : 'https://forms.gle/2T9vVTFacDRSP7Jt8'
                                        }
                                    >
                                        <Button
                                            variant={plan.popular ? 'default' : 'outline'}
                                            className={cn(
                                                'w-full font-medium transition-all duration-300',
                                                plan.popular
                                                    ? 'bg-primary hover:bg-primary/90 hover:shadow-md hover:shadow-primary/20'
                                                    : 'hover:border-primary/30 hover:bg-primary/5 hover:text-primary',
                                            )}
                                        >
                                            {plan.cta}
                                            <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                                        </Button>
                                    </Link>

                                </CardFooter>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
