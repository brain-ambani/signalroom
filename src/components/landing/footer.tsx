import Link from "next/link"

export function Footer() {
    return (
        <footer className="border-t py-12 bg-muted/10">
            <div className="container px-6 lg:px-8 mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-2">
                    <div className="h-5 w-5 bg-primary/20 rounded-sm" />
                    <span className="font-semibold text-lg">Signalroom</span>
                </div>

                <div className="text-sm text-muted-foreground">
                    &copy; {new Date().getFullYear()} Signalroom. All rights reserved.
                </div>

                <div className="flex gap-6 text-sm text-muted-foreground">
                    <Link href="#" className="hover:text-foreground">Privacy</Link>
                    <Link href="#" className="hover:text-foreground">Terms</Link>
                    <Link href="#" className="hover:text-foreground">Twitter</Link>
                </div>
            </div>
        </footer>
    )
}
