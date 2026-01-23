import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle2 } from "lucide-react"

export function Hero() {
    return (
        <section className="relative overflow-hidden pt-24 pb-20 lg:pt-32 lg:pb-28">
            <div className="container px-6 lg:px-8 mx-auto text-center">
                <div className="inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium bg-muted/50 mb-6">
                    <span className="flex h-1.5 w-1.5 rounded-full bg-green-500 mr-2 animate-pulse"></span>
                    Public Beta Now Live
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-foreground max-w-4xl mx-auto mb-6">
                    Cut through the noise. <br />
                    <span className="text-muted-foreground">Engage intentionally.</span>
                </h1>

                <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
                    Signalroom helps founders build authority on Reddit without the burnout.
                    Plan your comments, sync replies, and track emotional signals—all from a calm, focused dashboard.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
                    <Button size="lg" className="h-12 px-8 text-base rounded-full" asChild>
                        <Link href="/dashboard">
                            Start using Signalroom <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                    <Button variant="outline" size="lg" className="h-12 px-8 text-base rounded-full" asChild>
                        <Link href="#how-it-works">See how it works</Link>
                    </Button>
                </div>

                <div className="flex items-center justify-center gap-8 text-sm text-muted-foreground/80">
                    <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary" /> No spam tools</span>
                    <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary" /> Manual approval</span>
                    <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary" /> Privacy focused</span>
                </div>
            </div>

            {/* Background decoration */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -z-10 w-[1000px] h-[600px] bg-primary/5 rounded-full blur-3xl opacity-50" />
        </section>
    )
}
