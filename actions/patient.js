"use server";


import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";


// Get all appointments for the authenticated patient

export async function getPatientAppointments() {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("Unauthorized");
  }

  try {
    const user = await db.user.findUnique({
      where: {
        clerkUserID: userId,
        role: "USER",
      },
      select: {
        id: true,
      },
    });

    if (!user) {
      throw new Error("Patient not found");
    }

    const appointments = await db.appointment.findMany({
      where: {
        patientID: user.id,
      },
      include: {
        doctor: {
          select: {
            id: true,
            name: true,
            specialization: true, 
            imageURL: true,  
          },
        },
      },
      orderBy: {
        startTime: "asc",
      },
    });

    return { appointments };
  } catch (error) {
    return { error: "Failed to fetch appointments" };
  }
}