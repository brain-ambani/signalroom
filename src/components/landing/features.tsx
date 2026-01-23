import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Calendar, MessageSquare, Activity, Shield } from "lucide-react"

const features = [
    {
        title: "Intentional Planning",
        description: "Draft your comments ahead of time. Don't let the heat of the moment dictate your replies.",
        icon: Calendar,
    },
    {
        title: "Unified Reply Stream",
        description: "See all replies to your comments in one calm feed. No more doomscrolling through threads.",
        icon: MessageSquare,
    },
    {
        title: "Emotional Signals",
        description: "Track the sentiment and themes of your conversations. Measure clarity, resistance, and motivation.",
        icon: Activity,
    },
    {
        title: "Safe Automation",
        description: "No auto-posting. You approve every single action. Build trust, not spam.",
        icon: Shield,
    },
]

export function Features() {
    return (
        <section id="features" className="py-20 lg:py-28 bg-muted/30">
            <div className="container px-6 lg:px-8 mx-auto">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold tracking-tight mb-4">Built for the thoughtful founder</h2>
                    <p className="text-muted-foreground text-lg">
                        Stop chasing dopamine hits. Start building genuine relationships and authority.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((f, i) => (
                        <Card key={i} className="border-none shadow-md bg-background/50 hover:bg-background transition-colors">
                            <CardHeader>
                                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                                    <f.icon className="h-5 w-5 text-primary" />
                                </div>
                                <CardTitle className="text-xl">{f.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <CardDescription className="text-base leading-relaxed">
                                    {f.description}
                                </CardDescription>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
