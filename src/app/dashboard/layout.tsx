// import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
// import { AppSidebar } from "@/components/app-sidebar"

export default function Layout({ children }: { children: React.ReactNode }) {
    // We'll use a simple layout for now, assuming AppSidebar exists or simplified
    // Since I haven't installed sidebar component, I'll stick to a simple clean layout first.
    // The user requested shadcn/ui.

    return (
        <div className="min-h-screen bg-background text-foreground">
            <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-6">
                <div className="font-bold text-lg tracking-tight">Signalroom</div>
                <div className="ml-auto flex items-center gap-2">
                    {/* User nav would go here */}
                    <div className="h-8 w-8 rounded-full bg-slate-200" />
                </div>
            </header>
            <main className="flex-1">
                {children}
            </main>
        </div>
    )
}
