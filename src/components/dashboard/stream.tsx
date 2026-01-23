"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { RefreshCw } from "lucide-react"
import { getSyncedReplies, syncUserComments } from "@/app/actions"
import { useEffect, useState } from "react"
// import { toast } from "sonner" 
// I'll stick to simple alert or console for minimal deps unless shadcn installed sonner.
// shadcn init usually asks. I'll use standard alert for error.

export function ReplyStream() {
    const [replies, setReplies] = useState<any[]>([])
    const [isSyncing, setIsSyncing] = useState(false)

    useEffect(() => {
        loadReplies()
    }, [])

    async function loadReplies() {
        try {
            const data = await getSyncedReplies()
            setReplies(data)
        } catch (e) {
            console.error("Failed to load replies", e)
        }
    }

    async function handleSync() {
        setIsSyncing(true);
        try {
            const res = await syncUserComments();
            if (res.success) {
                // alert(`Synced! Count: ${res.count}`); 
                // reload replies
                loadReplies();
            } else {
                console.error(res.error);
            }
        } catch (e) {
            console.error(e);
        } finally {
            setIsSyncing(false);
        }
    }

    return (
        <Card className="flex-1 flex flex-col shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Inbox</CardTitle>
                <Button size="icon" variant="ghost" className="h-8 w-8" onClick={handleSync} disabled={isSyncing}>
                    <RefreshCw className={`h-4 w-4 ${isSyncing ? 'animate-spin' : ''}`} />
                </Button>
            </CardHeader>
            <CardContent className="flex-1 overflow-auto">
                <div className="space-y-4">
                    {replies.length === 0 ? (
                        <div className="text-xs text-muted-foreground text-center mt-10">
                            No new replies. Sync to check.
                        </div>
                    ) : (
                        replies.map((r: any) => (
                            <div key={r.id} className="p-3 bg-muted/30 border rounded-lg text-sm space-y-1">
                                <div className="flex justify-between">
                                    <p className="font-semibold text-xs">u/{r.author}</p>
                                    <span className="text-[10px] text-muted-foreground">{new Date(r.createdAt).toLocaleDateString()}</span>
                                </div>
                                <p className="text-muted-foreground text-xs line-clamp-3">
                                    {r.content}
                                </p>
                                <div className="flex gap-2 mt-2">
                                    {/* Tags would go here */}
                                    <Badge variant="outline" className="text-[10px] h-5">TAG</Badge>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </CardContent>
        </Card>
    )
}
