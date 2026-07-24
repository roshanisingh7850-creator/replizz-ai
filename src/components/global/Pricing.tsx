import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default function PricingComponent() {
    return (
        <div id="pricing">
            <h1 className=" text-2xl md:text-4xl text-center md:mb-16 -mt-20 md:-mt-0 font-semibold animate-fade-in">Choose the plan that fits <br /> your needs</h1>
            <div className="container mx-auto px-4 md:px-28 py-8">
                <div className="grid md:grid-cols-3 gap-6 items-start">
                    {/* Free Trial Card */}
                    <Card className="border-[#9333EA]">
                        <CardHeader>
                            <CardTitle className="text-2xl font-bold">Free Trial</CardTitle>
                            <p className="text-sm text-muted-foreground mt-2">
                                Ideal for small businesses needing quick access to essential features.
                            </p>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex items-baseline text-5xl font-bold">
                                ₹0/$0
                                {/* <span className="text-lg font-normal text-muted-foreground">/Month</span> */}
                            </div>
                            <Link href={'/dashboard'}>
                                <Button variant="outline" className="w-full mb-14">
                                    Start Free Trial
                                </Button>
                            </Link>

                            <ul className="space-y-3">
                                {[
                                    "AI-powered assistant",
                                    "100 AI message credits",
                                    "1 AI Agent",
                                    "500 KB agent training",
                                    "Integration with your website",
                                ].map((feature) => (
                                    <li key={feature} className="flex items-center gap-2">
                                        <div className="rounded-full bg-purple-100 p-1">
                                            <Check className="h-4 w-4 text-[#9333EA]" />
                                        </div>
                                        <span className="text-sm">{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>

                    {/* Business Card - Made Larger */}
                    <Card className="border-[#9333EA] md:-mt-8 md:mb-4 relative">
                        <div className="absolute inset-x-0 -top-px rounded-t-lg bg-[#9333EA] py-2 text-center text-sm text-white">
                            Most Popular
                        </div>
                        <CardHeader className="pt-8 mt-6">
                            <CardTitle className="text-2xl font-bold">Pro</CardTitle>
                            <p className="text-sm text-muted-foreground mt-2">
                                Ideal for businesses seeking advanced customer engagement features.
                            </p>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex items-baseline text-5xl font-bold">
                                ₹399/$5
                                {/* <span className="text-lg font-normal text-muted-foreground">/Month</span> */}
                            </div>
                            <Link href={'https://forms.gle/2T9vVTFacDRSP7Jt8'}>
                                <Button className="w-full bg-[#9333EA] hover:bg-[#7928CA] mb-12">Start with PRO</Button>
                            </Link>
                            <ul className="space-y-3">
                                {[
                                    "AI-powered assistant",
                                    "1,000 AI message credits",
                                    "3 AI Agent",
                                    "10 MB agent training",
                                    "Integration with your website",
                                    "Priority Support"
                                ].map((feature) => (
                                    <li key={feature} className="flex items-center gap-2">
                                        <div className="rounded-full bg-purple-100 p-1">
                                            <Check className="h-4 w-4 text-[#9333EA]" />
                                        </div>
                                        <span className="text-sm">{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>

                    {/* Enterprise Card */}
                    <Card className="border-[#9333EA]">
                        <CardHeader>
                            <CardTitle className="text-2xl font-bold">Enterprise</CardTitle>
                            <p className="text-sm text-muted-foreground mt-2">
                                Perfect for teams needing personalized service and enhanced security.
                            </p>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex items-baseline text-5xl font-bold">
                                ₹599/$7.5
                                {/* <span className="text-lg font-normal text-muted-foreground">/Month</span> */}
                            </div>
                            <Link href={'https://forms.gle/2T9vVTFacDRSP7Jt8'}>
                                <Button variant="outline" className="w-full mb-5">
                                    Start with ENTERPRISE
                                </Button>
                            </Link>
                            <ul className="space-y-3">
                                {[
                                    "AI-powered assistant",
                                    "3,000 AI message credits",
                                    "5 AI Agent",
                                    "30 MB agent training",
                                    "Integration with your website",
                                    "Completely white labelled",
                                    "Priority Support",
                                ].map((feature) => (
                                    <li key={feature} className="flex items-center gap-2">
                                        <div className="rounded-full bg-purple-100 p-1">
                                            <Check className="h-4 w-4 text-[#9333EA]" />
                                        </div>
                                        <span className="text-sm">{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                </div>
            </div>
                <h1 className="text-center mt-8 text-xs md:text-sm mx-4 md:mx-16 text-gray-500">These are not monthly or yearly plans; they are solely based on credits used. We do not have an integrated payment gateway at the moment, so you will be redirected to a Google Form to purchase a plan. Payment can be made via bank transfer, UPI, or crypto.</h1>
                <h1 className="text-center mt-5 text-sm text-gray-500">Have a doubt? Talk to me on <a href="https://wa.me/+916001612673" target="_blank" rel="noopener noreferrer" className="text-blue-500">WhatsApp.</a></h1>
        </div>
    )
}

