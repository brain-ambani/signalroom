import { Planner } from "@/components/dashboard/planner"
import { ReplyStream } from "@/components/dashboard/stream"
import { Signals } from "@/components/dashboard/signals"

export default function DashboardPage() {
    return (
        <div className="h-full w-full p-4 grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 lg:h-[calc(100vh-2rem)]">
            <div className="flex flex-col gap-4 h-full min-h-[500px]">
                <h2 className="text-lg font-semibold text-muted-foreground">Daily Planner</h2>
                <Planner />
            </div>

            <div className="flex flex-col gap-4 h-full min-h-[500px]">
                <h2 className="text-lg font-semibold text-muted-foreground">Reply Stream</h2>
                <ReplyStream />
            </div>

            <div className="flex flex-col gap-4 h-full min-h-[500px]">
                <h2 className="text-lg font-semibold text-muted-foreground">Signal Dashboard</h2>
                <Signals />
            </div>
        </div>
    )
}
