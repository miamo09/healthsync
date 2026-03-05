"use server";
import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";

// 1. Submit a Support Ticket
export async function submitSupportTicket(formData) {
  try {
    const { userId: clerkId } = await auth();
    if (!clerkId) return { success: false, error: "You must be logged in" };

    const name = formData.get("name");
    const email = formData.get("email");
    const subject = formData.get("subject");
    const message = formData.get("message");

    if (!name || !email || !subject || !message) {
      return { success: false, error: "All fields are required" };
    }

    const user = await db.user.findUnique({ where: { clerkUserID: clerkId } });
    if (!user) return { success: false, error: "User profile not found in database" };

    await db.supportTicket.create({
      data: {
        clerkUserID: user.clerkUserID, // Linking to the Internal ID (Option 2)
        name,
        email,
        subject,
        message,
        status: "open",
      },
    });

    revalidatePath("/contact-support");
    return { success: true, message: "Support ticket submitted successfully!" };
  } catch (error) {
    console.error("Support Ticket Error:", error);
    return { success: false, error: "Internal server error" };
  }
}

// 2. Submit a Review
export async function submitReview(rating, comment) {
  try {
    const { userId: clerkId } = await auth();
    if (!clerkId) return { success: false, error: "Unauthorized" };

    const user = await db.user.findUnique({ where: { clerkUserID: clerkId } });
    if (!user) return { success: false, error: "User not found" };

    await db.review.create({
      data: { 
        rating: Number(rating), // Ensure rating is a number
        comment, 
        clerkUserID: user.clerkUserID // Consistently using the internal ID
      },
    });

    revalidatePath("/contact-support");
    return { success: true, message: "Review posted successfully!" };
  } catch (error) {
    console.error("Review Error:", error);
    return { success: false, error: "Failed to post review" };
  }
}

// 3. Get Recent Reviews
export async function getRecentReviews() {
  try {
    return await db.review.findMany({
      take: 4,
      orderBy: { createdAt: "desc" },
      include: { user: { select: { name: true } } },
    });
  } catch (e) {
    return [];
  }
}