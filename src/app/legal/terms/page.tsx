import { Navbar } from "@/components/landing/navbar"
import { Footer } from "@/components/landing/footer"

export default function TermsPage() {
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1 py-16">
                <div className="container px-6 mx-auto max-w-3xl prose dark:prose-invert">
                    <h1>Terms of Service</h1>
                    <p>Last updated: {new Date().toLocaleDateString()}</p>

                    <h2>1. Acceptance of Terms</h2>
                    <p>By accessing and using Signalroom, you accept and agree to be bound by the terms and provision of this agreement.</p>

                    <h2>2. Description of Service</h2>
                    <p>Signalroom provides Reddit analytics and engagement management tools. You are responsible for all activities that occur under your account.</p>

                    <h2>3. Usage Rules</h2>
                    <p>You agree not to misuse the service or help anyone else do so. Specifically, you agree not to:</p>
                    <ul>
                        <li>Spam or harass users on Reddit.</li>
                        <li>Violate Reddit's Content Policy.</li>
                        <li>Reverse engineer the platform.</li>
                    </ul>

                    <h2>4. Termination</h2>
                    <p>We reserve the right to terminate or suspend your account immediately, without prior notice or liability, for any reason whatsoever.</p>
                </div>
            </main>
            <Footer />
        </div>
    )
}
