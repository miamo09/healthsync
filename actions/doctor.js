"use server";

import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";

export async function setAvailabilitySlots(formData) {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("Unauthorized user!!!");
  }

  try {
    const doctor = await db.user.findUnique({
      where: {
        clerkUserID: userId,
        role: "DOCTOR",
      },
    });

    if (!doctor) {
      throw new Error("Doctor not found");
    }

    // Get form data
    const startTime = formData.get("startTime");
    const endTime = formData.get("endTime");

    // Validate input
    if (!startTime || !endTime) {
      throw new Error("Start time and end time are required");
    }
    if (startTime >= endTime) {
      throw new Error("Start time must be before end time");
    }

    const existingSlots = await db.availabilitySlot.findMany({
      where: {
        doctorID: doctor.id,
      },
    });

    if (existingSlots.length > 0) {
      const slotWithNoAppointments = existingSlots.filter(
        (slot) => !slot.appointments,
      );

      if (slotWithNoAppointments.length > 0) {
        await db.availabilitySlot.deleteMany({
          where: {
            id: {
              in: slotWithNoAppointments.map((slot) => slot.id),
            },
          },
        });
      }
    }

    const newSlot = await db.availabilitySlot.create({
      data: {
        doctorID: doctor.id,
        startTime: new Date(startTime),
        endTime: new Date(endTime),
        status: "AVAILABLE",
      },
    });

    revalidatePath("/doctors");
    return { success: true, slot: newSlot };
  } catch (error) {
    throw new Error("Failed to set availability slots: " + error.message);
  }
}

export async function getDoctoravailabilitySlots() {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("User not authenticated");
  }

  try {
    const doctor = await db.user.findUnique({
      where: {
        clerkUserID: userId,
        role: "DOCTOR",
      },
    });

    if (!doctor) {
      throw new Error("Doctor not found");
    }

    const availabilitySlots = await db.availabilitySlot.findMany({
      where: {
        doctorID: doctor.id,
      },
      orderBy: {
        startTime: "asc",
      },
    });

    return { slots: availabilitySlots };
  } catch (error) {
    throw new Error(
      "Failed to get doctor availability slots: " + error.message,
    );
  }
}

export async function getDoctorAppointments() {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("User not authenticated");
  }

  try {
    const doctor = await db.user.findUnique({
      where: {
        clerkUserID: userId,
        role: "DOCTOR",
      },
    });

    if (!doctor) {
      throw new Error("Doctor not found");
    }
    const appointments = await db.appointment.findMany({
      where: {
        doctorID: doctor.id,
        status: {
          in: ["SCHEDULED"],
        },
      },
      include: {
        patient: true,
      },
      orderBy: {
        startTime: "asc",
      },
    });

    return { appointments };
  } catch (error) {
    throw new Error("Failed to get doctor appointments: " + error.message);
  }
}

export async function cancelAppointment(fromData) {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("User not authenticated");
  }

  try {
    const user = await db.user.findUnique({
      where: {
        clerkUserID: userId,
      },
    });

    if (!user) {
      throw new Error("User not found");
    }
    const appointmentId = fromData.get("appointmentId");

    if (!appointmentId) {
      throw new Error("Appointment ID is required");
    }

    const appointment = await db.appointment.findUnique({
      where: {
        id: appointmentId,
      },
      include: {
        patient: true,
        doctor: true,
      },
    });

    if (!appointment) {
      throw new Error("Appointment not found");
    }
    if (appointment.doctorID !== user.id && appointment.patientID !== user.id) {
      throw new Error("Unauthorized to cancel this appointment");
    }

    await db.$transaction(async (tx) => {
      await tx.appointment.update({
        where: { id: appointment.id },
        data: { status: "CANCELLED" },
      });
      await tx.creditTransaction.create({
        data: {
          userID: appointment.patientID,
          amount: 2,
          type: "APPOINTMENT_DEDUCTION",
        },
      });
      await tx.creditTransaction.create({
        data: {
          userID: appointment.doctorID,
          amount: -2,
          type: "APPOINTMENT_DEDUCTION",
        },
      });

      await tx.user.update({
        where: {
          id: appointment.patientID,
        },
        data: {
          credits: {
            increment: 2,
          },
        },
      });

      await tx.user.update({
        where: {
          id: appointment.doctorID,
        },
        data: {
          credits: {
            decrement: 2,
          },
        },
      });
    });

    if (user.role === "DOCTOR") {
      revalidatePath("/doctor/appointments");
    } else if (user.role === "USER") {
      revalidatePath("/appointments");
    }

    return { success: true };
  } catch (error) {
    throw new Error("Failed to cancel appointment: " + error.message);
  }
}

export async function addAppointmentNotes(formData) {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("User not authenticated");
  }

  try {
    const doctor = await db.user.findUnique({
      where: {
        clerkUserID: userId,
        role: "DOCTOR",
      },
    });

    if (!doctor) {
      throw new Error("Doctor not found");
    }

    const appointmentId = formData.get("appointmentId");
    const notes = formData.get("notes");

    const appointment = await db.appointment.findUnique({
      where: {
        id: appointmentId,
        doctorID: doctor.id,
      },
    });

    if (!appointment) {
      throw new Error("Appointment not found");
    }

    const updatedAppointment = await db.appointment.update({
      where: {
        id: appointmentId,
      },
      data: {
        notes,
      },
    });

    revalidatePath("/doctor");
    return { success: true, appointment: updatedAppointment };
  } catch (error) {
    throw new Error("Failed to update notes: " + error.message);
  }
}

export async function markAppointmentAsCompleted(formData) {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("User not authenticated");
  }

  try {
    const doctor = await db.user.findUnique({
      where: {
        clerkUserID: userId,
        role: "DOCTOR",
      },
    });

    if (!doctor) {
      throw new Error("Doctor not found");
    }

    const appointmentId = formData.get("appointmentId");

    if (!appointmentId) {
      throw new Error("Appointment ID is required");
    }

    const appointment = await db.appointment.findUnique({
      where: {
        id: appointmentId,
        doctorID: doctor.id,
      },
      include: {
        patient: true,
      },
    });

    if (!appointment) {
      throw new Error("Appointment not found");
    }

    if (appointment.status !== "SCHEDULED") {
      throw new Error("Only scheduled appointments can be marked as completed");
    }

    const now = new Date();
    const appointmentEndTime = new Date(appointment.endTime);

    if (now < appointmentEndTime) {
      throw new Error(
        "Cannot mark appointment as completed before it has ended",
      );
    }

    const updatedAppointment = await db.appointment.update({
      where: {
        id: appointmentId,
      },
      data: {
        status: "COMPLETED",
      },
    });

    revalidatePath("/doctor");
    return { success: true, appointment: updatedAppointment };
  } catch (error) {
    throw new Error("Failed to update notes: " + error.message);
  }
}
