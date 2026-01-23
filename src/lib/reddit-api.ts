import { prisma } from "./prisma";

const REDDIT_API_BASE = "https://oauth.reddit.com";

interface RedditComment {
    id: string; // t1_xyz
    body: string;
    subreddit: string;
    permalink: string;
    created_utc: number;
}

interface RedditListingResponse {
    kind: "Listing";
    data: {
        children: Array<{
            kind: "t1";
            data: RedditComment;
        }>;
    };
}

export class RedditAPI {
    private accessToken: string;

    constructor(accessToken: string) {
        this.accessToken = accessToken;
    }

    private async fetch(endpoint: string, options?: RequestInit) {
        const url = `${REDDIT_API_BASE}${endpoint}`;
        const headers = {
            Authorization: `bearer ${this.accessToken}`,
            "User-Agent": "Signalroom/0.1.0",
            ...options?.headers,
        };

        const response = await fetch(url, { ...options, headers });

        if (!response.ok) {
            if (response.status === 401) {
                throw new Error("Reddit API Unauthorized");
            }
            throw new Error(`Reddit API Error: ${response.statusText}`);
        }

        return response.json();
    }

    async getMe() {
        return this.fetch("/api/v1/me");
    }

    async getUserComments(username: string): Promise<RedditComment[]> {
        const response = (await this.fetch(
            `/user/${username}/comments?limit=25`
        )) as RedditListingResponse;

        return response.data.children.map((child) => child.data);
    }

    async getReplies(commentId: string) {
        // Fetching replies usually involves fetching the comment context 
        // or inbox. Simplified for now.
        // For inbox replies: /message/inbox with type=comment_reply
        return this.fetch("/message/inbox?type=comment_reply");
    }

    static async getClientForUser(userId: string) {
        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: { redditAccessToken: true, redditRefreshToken: true },
        });

        if (!user || !user.redditAccessToken) {
            throw new Error("User not linked to Reddit");
        }

        // TODO: Implement token refresh logic if expired
        return new RedditAPI(user.redditAccessToken);
    }
}
