import { Request, Response, NextFunction } from "express";
import prisma from "../lib/prisma.js";

// This middleware bypasses real auth and auto-logs everyone in as "Demo User"
export const protect = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const DEMO_EMAIL = "demo@example.com";

        // 1. Check if our "Demo User" already exists
        let user = await prisma.user.findUnique({
            where: { email: DEMO_EMAIL }
        });

        // 2. If not, create the Demo User automatically
        if (!user) {
            console.log("⚙️ Creating Demo User for bypass...");
            user = await prisma.user.create({
                data: {
                    name: "Demo User",
                    email: DEMO_EMAIL,
                    credits: 500, // Start with plenty of credits
                    emailVerified: true,
                    createdAt: new Date(),
                    updatedAt: new Date()
                }
            });
        }

        // 3. Force the request to use this user's ID
        // This tricks the controllers into thinking the user is logged in
        (req as any).userId = user.id;

        next();
    } catch (error) {
        console.error("Auth Bypass Error:", error);
        res.status(500).json({ message: "Internal Server Error during Auth Bypass" });
    }
};