"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// import { authClient } from "@/lib/auth-client" // We'll need to make this file actually or just use server actions/redirects. 
// Given previous issues with auth-client import, I will use a simple form that hits the API or mock it for now.
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function LoginPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-muted/20 p-4">
            <div className="absolute top-8 left-8">
                <Button variant="ghost" asChild className="gap-2">
                    <Link href="/"><ArrowLeft className="h-4 w-4" /> Back to Home</Link>
                </Button>
            </div>

            <Card className="w-full max-w-md shadow-lg">
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl font-bold">Welcome back</CardTitle>
                    <CardDescription>
                        Sign in to Signalroom to manage your specific engagement.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Button className="w-full" variant="outline" type="button" onClick={() => window.location.href = '/api/auth/signin/google'}>
                        <span className="mr-2">G</span> Continue with Google
                    </Button>
                    <Button className="w-full bg-[#FF4500] hover:bg-[#FF4500]/90 text-white" type="button" onClick={() => window.location.href = '/api/auth/signin/reddit'}>
                        <span className="mr-2 font-bold">r/</span> Continue with Reddit
                    </Button>

                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-background px-2 text-muted-foreground">
                                Or continue with email
                            </span>
                        </div>
                    </div>

                    {/* Email form is generic for now as we focused on OAuth */}
                    <div className="space-y-2">
                        <Button className="w-full" disabled>Email Sign in (Coming Soon)</Button>
                    </div>

                    <p className="text-xs text-center text-muted-foreground mt-4">
                        By clicking continue, you agree to our <Link href="/legal/terms" className="underline">Terms of Service</Link> and <Link href="/legal/privacy" className="underline">Privacy Policy</Link>.
                    </p>
                </CardContent>
            </Card>
        </div>
    )
}
