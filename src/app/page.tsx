import { Navbar } from "@/components/landing/navbar"
import { Hero } from "@/components/landing/hero"
import { Features } from "@/components/landing/features"
import { Footer } from "@/components/landing/footer"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Features />
        <section id="how-it-works" className="py-20 text-center">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold mb-12">How it works</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="p-6">
                <div className="text-4xl font-bold text-primary/20 mb-4">01</div>
                <h3 className="text-xl font-semibold mb-2">Connect</h3>
                <p className="text-muted-foreground">Link your Reddit account securely. We only read what you let us.</p>
              </div>
              <div className="p-6">
                <div className="text-4xl font-bold text-primary/20 mb-4">02</div>
                <h3 className="text-xl font-semibold mb-2">Plan</h3>
                <p className="text-muted-foreground">Draft your thoughts in a focused environment, away from the noise.</p>
              </div>
              <div className="p-6">
                <div className="text-4xl font-bold text-primary/20 mb-4">03</div>
                <h3 className="text-xl font-semibold mb-2">Engage</h3>
                <p className="text-muted-foreground">Post when ready and track the signal, not just the noise.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
