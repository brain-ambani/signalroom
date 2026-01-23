"use server";

import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { RedditAPI } from "@/lib/reddit-api";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function syncUserComments() {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session?.user) {
        return { success: false, error: "Unauthorized" };
    }

    try {
        const reddit = await RedditAPI.getClientForUser(session.user.id);
        const userComments = await reddit.getUserComments(session.user.name || "");

        // In a real app, you'd iterate and upsert
        console.log(`Fetched ${userComments.length} comments for ${session.user.name}`);

        return { success: true, count: userComments.length };
    } catch (error: any) {
        console.error("Sync error:", error);
        return { success: false, error: error.message };
    }
}

export async function createPlannedComment(subreddit: string, content: string) {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session?.user) {
        return { success: false, error: "Unauthorized" };
    }

    try {
        await prisma.plannedComment.create({
            data: {
                userId: session.user.id,
                subreddit,
                content,
                status: "draft"
            }
        });
        revalidatePath("/dashboard");
        return { success: true };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}

export async function postCommentToReddit(plannedCommentId: string) {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session?.user) {
        return { success: false, error: "Unauthorized" };
    }

    const planned = await prisma.plannedComment.findUnique({
        where: { id: plannedCommentId, userId: session.user.id }
    });

    if (!planned) return { success: false, error: "Comment not found" };
    if (planned.status === "posted") return { success: false, error: "Already posted" };

    try {
        // const reddit = await RedditAPI.getClientForUser(session.user.id);
        // await reddit.postComment(aside from implementation);

        // Mock success for now
        await prisma.plannedComment.update({
            where: { id: plannedCommentId },
            data: {
                status: "posted",
                updatedAt: new Date()
            }
        });

        revalidatePath("/dashboard");
        return { success: true };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}

export async function getPlannedComments() {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session?.user) return [];

    return prisma.plannedComment.findMany({
        where: { userId: session.user.id },
        orderBy: { createdAt: "desc" }
    });
}

export async function getSyncedReplies() {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session?.user) return [];

    return prisma.reply.findMany({
        where: { userId: session.user.id },
        include: { redditComment: true },
        orderBy: { createdAt: "desc" }
    });
}
