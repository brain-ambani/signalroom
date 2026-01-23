import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Navbar } from "@/components/landing/navbar"
import { Footer } from "@/components/landing/footer"

export default function ContactPage() {
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1 py-16">
                <div className="container px-6 mx-auto max-w-xl">
                    <div className="text-center mb-10">
                        <h1 className="text-3xl font-bold mb-4">Contact Support</h1>
                        <p className="text-muted-foreground">
                            Have a question or need help? Send us a message and we'll get back to you as soon as possible.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">First name</label>
                                <Input placeholder="Jane" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Last name</label>
                                <Input placeholder="Doe" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Email</label>
                            <Input type="email" placeholder="jane@example.com" />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Message</label>
                            <Textarea placeholder="How can we help?" className="min-h-[120px]" />
                        </div>

                        <Button className="w-full">Send Message</Button>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}
