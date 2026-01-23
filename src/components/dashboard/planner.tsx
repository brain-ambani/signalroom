"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Send, Trash } from "lucide-react"
import { createPlannedComment, getPlannedComments, postCommentToReddit } from "@/app/actions"
import { useEffect, useState } from "react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export function Planner() {
    const [comments, setComments] = useState<any[]>([])
    const [isCreating, setIsCreating] = useState(false)
    const [newSubreddit, setNewSubreddit] = useState("")
    const [newContent, setNewContent] = useState("")

    useEffect(() => {
        loadComments()
    }, [])

    async function loadComments() {
        try {
            const data = await getPlannedComments()
            setComments(data)
        } catch (e) {
            console.error("Failed to load comments", e)
        }
    }

    async function handleCreate() {
        if (!newSubreddit || !newContent) return;
        await createPlannedComment(newSubreddit, newContent);
        setIsCreating(false);
        setNewSubreddit("");
        setNewContent("");
        loadComments();
    }

    async function handlePost(id: string) {
        if (!confirm("Are you sure you want to post this to Reddit?")) return;
        await postCommentToReddit(id);
        loadComments();
    }

    return (
        <Card className="flex-1 flex flex-col shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Comments Planned</CardTitle>
                <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => setIsCreating(!isCreating)}>
                    <Plus className="h-4 w-4" />
                </Button>
            </CardHeader>
            <CardContent className="flex-1 overflow-auto space-y-3">
                {isCreating && (
                    <div className="p-3 border rounded-md space-y-2 bg-muted/40">
                        <Input placeholder="Subreddit (e.g. r/SaaS)" value={newSubreddit} onChange={e => setNewSubreddit(e.target.value)} className="h-8 text-xs" />
                        <Textarea placeholder="What's your plan?" value={newContent} onChange={e => setNewContent(e.target.value)} className="min-h-[80px] text-xs" />
                        <div className="flex justify-end gap-2">
                            <Button size="sm" variant="outline" onClick={() => setIsCreating(false)}>Cancel</Button>
                            <Button size="sm" onClick={handleCreate}>Save Draft</Button>
                        </div>
                    </div>
                )}

                {comments.length === 0 && !isCreating ? (
                    <div className="text-xs text-muted-foreground text-center mt-10">
                        No planned comments yet.
                    </div>
                ) : (
                    comments.map((c: any) => (
                        <div key={c.id} className="p-3 border rounded-md text-sm space-y-2">
                            <div className="flex justify-between items-center text-xs text-muted-foreground">
                                <span className="font-bold text-foreground">{c.subreddit}</span>
                                <span className={c.status === "posted" ? "text-green-600 font-medium" : "text-amber-600 font-medium capitalize"}>{c.status}</span>
                            </div>
                            <p className="line-clamp-3 text-sm">{c.content}</p>
                            {c.status === 'draft' && (
                                <div className="flex justify-end pt-2">
                                    <Button size="sm" variant="ghost" className="h-6 gap-1 text-xs" onClick={() => handlePost(c.id)}>
                                        <Send className="h-3 w-3" /> Post
                                    </Button>
                                </div>
                            )}
                        </div>
                    ))
                )}
            </CardContent>
        </Card>
    )
}
