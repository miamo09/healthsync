"use server";

import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";


export async function setUserRole(fromData) {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("User is not authenticated!!!");
  }

  // Finding the user in the database

  const user = await db.user.findUnique({
    where: { clerkUserID: userId },
  });

  if (!user) throw new Error("User not found in database");

  const role = fromData.get("role");

  if (!role || !["USER", "DOCTOR"].includes(role)) {
    throw new Error("Invalid role");
  }

  try {
    if (role === "USER") {
      await db.user.update({
        where: {
          clerkUserID: userId,
        },
        data: {
          role: "USER",
        },
      });

      revalidatePath("/");
      return { success: true, redirect: "/doctors" };
    }

    if (role === "DOCTOR") {
      // 1. Get the raw values from FormData
      const specialization = fromData.get("specialization");
      const rawExperience = fromData.get("experienceYears"); // Renamed to rawExperience
      const credentials = fromData.get("credentials");
      const description = fromData.get("description");

      // 2. Check for missing fields
      if (!specialization || !rawExperience || !credentials || !description) {
        throw new Error("Missing required fields!!! All fields are required.");
      }

      // 3. Convert the string to an actual Integer for Prisma
      const experienceYears = parseInt(rawExperience, 10);

      // 4. Validate that the conversion worked
      if (isNaN(experienceYears)) {
        throw new Error("Experience Years must be a valid number.");
      }

      // 5. Update the Database
      await db.user.update({
        where: {
          clerkUserID: userId,
        },
        data: {
          role: "DOCTOR",
          specialization,
          experienceYears, // Now this is a valid Int
          credentials,
          description,
          verificationStatus: "PENDING",
        },
      });

      revalidatePath("/");
      return { success: true, redirect: "/doctor/verification" };
    }
  } catch (error) {
    console.error("Failed to set user role:", error);
    throw new Error(`Failed to update user profile: ${error.message}`);
  }
}

export async function getCurrentUser() {
  const { userId } = await auth();

  if (!userId) {
    return null;
  }

  try {
    const user = await db.user.findUnique({
      where: { clerkUserID: userId },
    });

    return user;
  } catch (error) {
    console.error("Failed to get user information:", error);
    return null;
  }
}
