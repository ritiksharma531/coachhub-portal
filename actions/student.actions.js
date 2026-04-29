"use server";

import connectDB from "@/lib/mongodb";
import User from "@/models/User";
import Student from "@/models/Student";
import bcrypt from "bcryptjs";
import { getSession } from "@/lib/session";
import { revalidatePath } from "next/cache";

// DEFAULT FEE EXPLICITLY REQUESTED BY USER
const DEFAULT_MONTHLY_FEE = 3000;

export async function addStudent(prevState, formData) {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    return { error: "Not allowed" };
  }

  const name = formData.get("name")?.toString().trim();
  const phone = formData.get("phone")?.toString().trim();
  const password = formData.get("password")?.toString() || "student123";
  const fatherName = formData.get("fatherName")?.toString().trim() || "";
  const className = formData.get("className")?.toString().trim() || "";
  const batchTime = formData.get("batchTime")?.toString().trim() || "";
  const address = formData.get("address")?.toString().trim() || "";
  const monthlyFee = parseFloat(formData.get("monthlyFee")) || DEFAULT_MONTHLY_FEE;

  if (!name || !phone) {
    return { error: "Name and phone number are required" };
  }

  if (phone.length < 10) {
    return { error: "Please enter a valid phone number" };
  }

  try {
    await connectDB();

    // Check if phone already exists
    const existingUser = await User.findOne({ phone });
    if (existingUser) {
      return { error: "This phone number is already registered" };
    }

    // Create user account
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      phone,
      password: hashedPassword,
      role: "student",
    });

    // Create student profile
    await Student.create({
      userId: user._id,
      name,
      fatherName,
      phone,
      className,
      batchTime,
      address,
      monthlyFee,
    });

    revalidatePath("/admin/students");
    revalidatePath("/admin");
    return { success: "Student added! Password: " + password };
  } catch (error) {
    console.error("Add student error:", error);
    return { error: "Failed to add student. Please try again" };
  }
}

export async function completeStudentRegistration(prevState, formData) {
  const session = await getSession();
  if (!session || session.role !== "student") {
    return { error: "Not authorized" };
  }

  const fatherName = formData.get("fatherName")?.toString().trim() || "";
  const className = formData.get("className")?.toString().trim() || "";
  const batchTime = formData.get("batchTime")?.toString().trim() || "";
  const address = formData.get("address")?.toString().trim() || "";

  const group = formData.get("group")?.toString().trim() || "";
  const dob = formData.get("dob")?.toString().trim() || "";
  const medium = formData.get("medium")?.toString().trim() || "";
  const school = formData.get("school")?.toString().trim() || "";
  const studentType = formData.get("studentType")?.toString().trim() || "";
  const religion = formData.get("religion")?.toString().trim() || "";
  const category = formData.get("category")?.toString().trim() || "";
  const fatherOccupation = formData.get("fatherOccupation")?.toString().trim() || "";
  const altPhone = formData.get("altPhone")?.toString().trim() || "";
  const tenthPercentage = parseFloat(formData.get("tenthPercentage")) || null;
  const subjects = formData.getAll("subjects").map(s => s.toString()) || [];

  let photoBase64 = "";
  const photoFile = formData.get("photo");
  if (photoFile && photoFile.size > 0 && photoFile.type.startsWith("image/")) {
    if (photoFile.size > 500 * 1024) {
      return { error: "Photo size is too large. Please keep it under 500KB." };
    }
    const arrayBuffer = await photoFile.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    photoBase64 = `data:${photoFile.type};base64,${buffer.toString("base64")}`;
  }

  if (!className) {
     return { error: "Class is required" };
  }

  try {
    await connectDB();
    
    // Check if they already have a profile
    const existingStudent = await Student.findOne({ userId: session.userId });
    if (existingStudent) {
      return { error: "Profile is already complete!" };
    }

    // Lookup user to get name and phone
    const user = await User.findById(session.userId);
    if (!user) {
      return { error: "Internal Auth Error. User missing." };
    }

    await Student.create({
      userId: user._id,
      name: user.name,
      phone: user.phone,
      fatherName,
      className,
      batchTime,
      address,
      group,
      dob,
      medium,
      school,
      studentType,
      religion,
      category,
      fatherOccupation,
      altPhone,
      subjects,
      tenthPercentage,
      photo: photoBase64,
      monthlyFee: DEFAULT_MONTHLY_FEE,
      status: "active"
    });

    revalidatePath("/student");
    // Since the layout depends on Student model existing, Next.js can be tricky. We might just return a success payload and let client refresh.
    return { success: "Profile completed!" };
  } catch (error) {
    console.error("Profile completion error:", error);
    return { error: "Failed to load profile. Please try again later." };
  }
}

export async function getStudents(search = "", filter = "", batch = "", sortBy = "newest") {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    return [];
  }

  try {
    await connectDB();
    let query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { phone: { $regex: search, $options: "i" } },
        { fatherName: { $regex: search, $options: "i" } },
      ];
    }

    if (filter && filter !== "all") {
      query.status = filter;
    }

    if (batch && batch !== "all") {
      query.batchTime = batch;
    }

    // Dynamic sorting
    let sortOptions = { createdAt: -1 }; // Default: Newest
    if (sortBy === "name") sortOptions = { name: 1 };
    if (sortBy === "fees_high") sortOptions = { monthlyFee: -1 };
    if (sortBy === "fees_low") sortOptions = { monthlyFee: 1 };

    const students = await Student.find(query)
      .sort(sortOptions)
      .collation({ locale: "en", strength: 2 })
      .lean();

    return JSON.parse(JSON.stringify(students));
  } catch (error) {
    console.error("Get students error:", error);
    return [];
  }
}

export async function getStudentById(id) {
  const session = await getSession();
  if (!session) return null;

  try {
    await connectDB();

    // If student role, only allow viewing own profile
    if (session.role === "student") {
      const student = await Student.findOne({ userId: session.userId }).lean();
      return student ? JSON.parse(JSON.stringify(student)) : null;
    }

    const student = await Student.findById(id).lean();
    return student ? JSON.parse(JSON.stringify(student)) : null;
  } catch (error) {
    console.error("Get student error:", error);
    return null;
  }
}

export async function updateStudent(prevState, formData) {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    return { error: "Not allowed" };
  }

  const id = formData.get("id")?.toString();
  const name = formData.get("name")?.toString().trim();
  const fatherName = formData.get("fatherName")?.toString().trim() || "";
  const className = formData.get("className")?.toString().trim() || "";
  const batchTime = formData.get("batchTime")?.toString().trim() || "";
  const address = formData.get("address")?.toString().trim() || "";
  const monthlyFee = parseFloat(formData.get("monthlyFee")) || 0;
  const status = formData.get("status")?.toString() || "active";

  if (!id || !name) {
    return { error: "Name is required" };
  }

  try {
    await connectDB();
    await Student.findByIdAndUpdate(id, {
      name,
      fatherName,
      className,
      batchTime,
      address,
      monthlyFee,
      status,
    });

    revalidatePath("/admin/students");
    revalidatePath(`/admin/students/${id}`);
    revalidatePath("/admin");
    return { success: "Student updated!" };
  } catch (error) {
    console.error("Update student error:", error);
    return { error: "Failed to update student" };
  }
}

export async function deleteStudent(id) {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    return { error: "Not allowed" };
  }

  try {
    await connectDB();
    const student = await Student.findById(id);
    if (student) {
      await User.findByIdAndDelete(student.userId);
      await Student.findByIdAndDelete(id);
    }

    revalidatePath("/admin/students");
    revalidatePath("/admin");
    return { success: "Student removed" };
  } catch (error) {
    console.error("Delete student error:", error);
    return { error: "Failed to remove student" };
  }
}

export async function getDashboardStats() {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    return null;
  }

  try {
    await connectDB();
    const totalStudents = await Student.countDocuments({ status: "active" });
    const allStudents = await Student.find({ status: "active" }).lean();

    // Get current month payments
    const Payment = (await import("@/models/Payment")).default;
    const now = new Date();
    const currentMonth = now.toLocaleString("default", { month: "long", year: "numeric" });

    const monthPayments = await Payment.find({ forMonth: currentMonth }).lean();
    const totalCollected = monthPayments.reduce((sum, p) => sum + p.amount, 0);

    const totalExpected = allStudents.reduce((sum, s) => sum + (s.monthlyFee || 0), 0);
    const paidStudentIds = monthPayments.map((p) => p.studentId.toString());
    const pendingCount = allStudents.filter(
      (s) => !paidStudentIds.includes(s._id.toString())
    ).length;

    // Recent students
    const recentStudents = await Student.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .lean();

    return JSON.parse(
      JSON.stringify({
        totalStudents,
        totalCollected,
        totalExpected,
        pendingCount,
        currentMonth,
        recentStudents,
      })
    );
  } catch (error) {
    console.error("Dashboard stats error:", error);
    return null;
  }
}
