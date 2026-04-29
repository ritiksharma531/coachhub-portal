"use server";

import connectDB from "@/lib/mongodb";
import User from "@/models/User";
import Student from "@/models/Student";
import bcrypt from "bcryptjs";
import { createSession, deleteSession } from "@/lib/session";
import { redirect } from "next/navigation";

export async function loginAction(prevState, formData) {
  const phone = formData.get("phone")?.toString().trim();
  const password = formData.get("password")?.toString();

  if (!phone || !password) {
    return { error: "Please enter phone number and password" };
  }

  try {
    await connectDB();
    const user = await User.findOne({ phone });

    if (!user) {
      return { error: "No account found with this phone number" };
    }

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      return { error: "Wrong password. Please try again" };
    }

    await createSession(user._id.toString(), user.role, user.name);
  } catch (error) {
    console.error("Login error:", error);
    return { error: "Something went wrong. Please try again" };
  }

  // Get user role for redirect (need to fetch again since we're outside try block)
  await connectDB();
  const user = await User.findOne({ phone });
  redirect(user.role === "admin" ? "/admin" : "/student");
}

export async function signupAction(prevState, formData) {
  const name = formData.get("name")?.toString().trim();
  const phone = formData.get("phone")?.toString().trim();
  const password = formData.get("password")?.toString();

  if (!name || !phone || !password) {
    return { error: "Please fill in all fields" };
  }

  if (phone.length < 10) {
    return { error: "Phone number too short" };
  }

  if (password.length < 6) {
    return { error: "Password must be at least 6 characters" };
  }

  let finalUserId = null;

  try {
    await connectDB();
    const existing = await User.findOne({ phone });

    if (existing) {
      return { error: "Phone number already registered. Please login." };
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      phone,
      password: hashedPassword,
      role: "student",
    });

    finalUserId = user._id.toString();
    await createSession(finalUserId, "student", name);
  } catch (error) {
    console.error("Signup error:", error);
    return { error: "An error occurred during registration. Please try again." };
  }

  redirect("/student");
}

export async function logoutAction() {
  await deleteSession();
  redirect("/login");
}
