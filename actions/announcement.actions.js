"use server";

import connectDB from "@/lib/mongodb";
import Announcement from "@/models/Announcement";
import { getSession } from "@/lib/session";
import { revalidatePath } from "next/cache";

export async function createAnnouncement(prevState, formData) {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    return { error: "Not allowed" };
  }

  const title = formData.get("title")?.toString().trim();
  const message = formData.get("message")?.toString().trim();

  if (!title || !message) {
    return { error: "Please fill title and message" };
  }

  try {
    await connectDB();
    await Announcement.create({ title, message });

    revalidatePath("/admin/announcements");
    revalidatePath("/student/announcements");
    revalidatePath("/student");
    return { success: "Notice posted!" };
  } catch (error) {
    console.error("Create announcement error:", error);
    return { error: "Failed to post notice" };
  }
}

export async function getAnnouncements() {
  try {
    await connectDB();
    const announcements = await Announcement.find()
      .sort({ createdAt: -1 })
      .lean();
    return JSON.parse(JSON.stringify(announcements));
  } catch (error) {
    console.error("Get announcements error:", error);
    return [];
  }
}

export async function deleteAnnouncement(id) {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    return { error: "Not allowed" };
  }

  try {
    await connectDB();
    await Announcement.findByIdAndDelete(id);

    revalidatePath("/admin/announcements");
    revalidatePath("/student/announcements");
    revalidatePath("/student");
    return { success: "Notice removed" };
  } catch (error) {
    console.error("Delete announcement error:", error);
    return { error: "Failed to remove notice" };
  }
}
