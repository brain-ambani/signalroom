import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./prisma";

export const auth = betterAuth({
    database: prismaAdapter(prisma, {
        provider: "postgresql",
    }),
    socialProviders: {
        google: {
            clientId: process.env.GOOGLE_CLIENT_ID || "",
            clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
        },
        reddit: {
            clientId: process.env.REDDIT_CLIENT_ID || "",
            clientSecret: process.env.REDDIT_CLIENT_SECRET || "",
        },
    },
    // We can add plugins or other settings here
});
