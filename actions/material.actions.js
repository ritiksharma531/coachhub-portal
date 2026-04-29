"use server";

import { revalidatePath } from "next/cache";
import connectDB from "@/lib/mongodb";
import Material from "@/models/Material";
import { writeFile, unlink, mkdir } from "fs/promises";
import path from "path";

/**
 * Get all study materials
 */
export async function getMaterials() {
  try {
    await connectDB();
    const materials = await Material.find({}).sort({ createdAt: -1 });
    return { success: true, data: JSON.parse(JSON.stringify(materials)) };
  } catch (error) {
    console.error("Error fetching materials:", error);
    return { success: false, error: "Failed to fetch materials" };
  }
}

/**
 * Upload a study material
 */
export async function uploadMaterial(formData) {
  try {
    const title = formData.get("title");
    const description = formData.get("description");
    const category = formData.get("category") || "General";
    const file = formData.get("file");

    if (!file || !title) {
      return { success: false, error: "Title and file are required" };
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Ensure uploads directory exists
    const uploadDir = path.join(process.cwd(), "public", "uploads");
    try {
      await mkdir(uploadDir, { recursive: true });
    } catch (err) {
      // Directory might already exist
    }

    // Create a unique filename
    const timestamp = Date.now();
    const safeFileName = file.name.replace(/[^a-z0-9.]/gi, "_").toLowerCase();
    const fileName = `${timestamp}_${safeFileName}`;
    const filePath = path.join(uploadDir, fileName);
    const fileUrl = `/uploads/${fileName}`;

    // Write file to public/uploads
    await writeFile(filePath, buffer);

    await connectDB();
    const newMaterial = await Material.create({
      title,
      description,
      category,
      fileUrl,
      fileName: file.name,
      fileType: file.type,
    });

    revalidatePath("/admin/materials");
    revalidatePath("/student/materials");

    return { 
      success: true, 
      data: JSON.parse(JSON.stringify(newMaterial)) 
    };
  } catch (error) {
    console.error("Error uploading material:", error);
    return { success: false, error: "Failed to upload material: " + error.message };
  }
}

/**
 * Delete a study material
 */
export async function deleteMaterial(id) {
  try {
    await connectDB();
    const material = await Material.findById(id);
    
    if (!material) {
      return { success: false, error: "Material not found" };
    }

    // Try to delete the physical file
    try {
      const filePath = path.join(process.cwd(), "public", material.fileUrl);
      await unlink(filePath);
    } catch (err) {
      console.warn("Could not delete physical file:", err.message);
      // Continue deleting from DB even if file is missing
    }

    await Material.findByIdAndDelete(id);

    revalidatePath("/admin/materials");
    revalidatePath("/student/materials");

    return { success: true };
  } catch (error) {
    console.error("Error deleting material:", error);
    return { success: false, error: "Failed to delete material" };
  }
}
