import { Navbar } from "@/components/landing/navbar"
import { Footer } from "@/components/landing/footer"

export default function PrivacyPage() {
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1 py-16">
                <div className="container px-6 mx-auto max-w-3xl prose dark:prose-invert">
                    <h1>Privacy Policy</h1>
                    <p>Last updated: {new Date().toLocaleDateString()}</p>

                    <h2>1. Information We Collect</h2>
                    <p>We collect information you provide directly to us, such as your name, email address, and Reddit account information when you link it.</p>

                    <h2>2. How We Use Information</h2>
                    <p>We use the information we collect to operate, maintain, and provide the features of Signalroom.</p>

                    <h2>3. Data Security</h2>
                    <p>We implement appropriate technical and organizational measures to protect your personal data against unauthorized or unlawful processing.</p>

                    <h2>4. Contact Us</h2>
                    <p>If you have any questions about this Privacy Policy, please contact us.</p>
                </div>
            </main>
            <Footer />
        </div>
    )
}
