import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Check } from "lucide-react"
import { Navbar } from "@/components/landing/navbar"
import { Footer } from "@/components/landing/footer"

const tiers = [
    {
        name: "Starter",
        price: "$0",
        description: "Perfect for testing the waters.",
        features: [
            "Manage 1 Reddit account",
            "Draft up to 10 comments/day",
            "Sync recent 50 replies",
            "Basic emotional tagging",
        ],
        cta: "Get Started",
        popular: false,
    },
    {
        name: "Pro",
        price: "$29",
        description: "For serious founders building authority.",
        features: [
            "Manage 3 Reddit accounts",
            "Unlimited drafts",
            "Real-time sync",
            "Advanced emotional signals",
            "Priority support",
        ],
        cta: "Start Free Trial",
        popular: true,
    },
    {
        name: "Agency",
        price: "$99",
        description: "For teams managing multiple brands.",
        features: [
            "Unlimited Reddit accounts",
            "Team collaboration",
            "White-label reports",
            "API Access",
            "Dedicated account manager",
        ],
        cta: "Contact Sales",
        popular: false,
    },
]

export default function PricingPage() {
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1 py-24">
                <div className="container px-6 mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h1 className="text-4xl font-bold tracking-tight mb-4">Simple, transparent pricing</h1>
                        <p className="text-xl text-muted-foreground">
                            Choose the plan that fits your growth stage. No hidden fees.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
                        {tiers.map((tier) => (
                            <Card key={tier.name} className={`flex flex-col ${tier.popular ? 'border-primary ring-1 ring-primary shadow-lg scale-105' : ''}`}>
                                <CardHeader>
                                    <CardTitle className="text-2xl">{tier.name}</CardTitle>
                                    <CardDescription>{tier.description}</CardDescription>
                                </CardHeader>
                                <CardContent className="flex-1">
                                    <div className="text-4xl font-bold mb-6">
                                        {tier.price}<span className="text-base font-normal text-muted-foreground">/mo</span>
                                    </div>
                                    <ul className="space-y-3">
                                        {tier.features.map((feature) => (
                                            <li key={feature} className="flex items-center gap-2 text-sm">
                                                <Check className="h-4 w-4 text-green-500" />
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </CardContent>
                                <CardFooter>
                                    <Button className="w-full" variant={tier.popular ? "default" : "outline"}>
                                        {tier.cta}
                                    </Button>
                                </CardFooter>
                            </Card>
                        ))}
                    </div>

                    <div className="mt-24 max-w-3xl mx-auto">
                        <h2 className="text-2xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
                        <div className="space-y-6">
                            <div>
                                <h3 className="font-semibold text-lg mb-2">Can I cancel anytime?</h3>
                                <p className="text-muted-foreground">Yes, you can cancel your subscription at any time. We'll simply stop billing you at the end of your complete billing cycle.</p>
                            </div>
                            <div>
                                <h3 className="font-semibold text-lg mb-2">Do you follow Reddit's API rules?</h3>
                                <p className="text-muted-foreground">Absolutely. We are fully compliant with Reddit's data policy and rate limits. We strictly prohibit spam and auto-posting.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}
