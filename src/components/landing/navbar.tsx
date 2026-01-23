"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
// import { authClient } from "@/lib/auth-client" // We need to create a client-side auth helper or use redirects
// Since better-auth is server-side mostly, for client implementation we usually use the client SDK.
// I will stick to simple Link to /dashboard or /api/auth/signin for now.

export function Navbar() {
    return (
        <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
            <div className="container flex h-16 items-center justify-between px-6 lg:px-8 mx-auto">
                <div className="flex items-center gap-2">
                    <div className="h-6 w-6 bg-primary rounded-md" /> {/* Logo placeholder */}
                    <span className="font-bold text-lg tracking-tight">Signalroom</span>
                </div>

                <div className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
                    <Link href="/#features" className="hover:text-foreground transition-colors">Features</Link>
                    <Link href="/#how-it-works" className="hover:text-foreground transition-colors">How It Works</Link>
                    <Link href="/pricing" className="hover:text-foreground transition-colors">Pricing</Link>
                </div>

                <div className="flex items-center gap-4">
                    <Link href="/login" className="text-sm font-medium hover:underline underline-offset-4 hidden sm:block">
                        Log in
                    </Link>
                    <Button asChild size="sm">
                        <Link href="/login">Get Started</Link>
                    </Button>
                </div>
            </div>
        </nav>
    )
}
