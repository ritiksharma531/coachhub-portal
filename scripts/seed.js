import mongoose from "mongoose";
import bcrypt from "bcryptjs";

// Load env
import { config } from "dotenv";
config({ path: ".env.local" });

const MONGODB_URI = process.env.MONGODB_URI;
const ADMIN_PHONE = process.env.ADMIN_PHONE || "9999999999";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123";
const ADMIN_NAME = process.env.ADMIN_NAME || "Admin";

async function seed() {
  try {
    console.log("Connecting to database...");
    await mongoose.connect(MONGODB_URI);
    console.log("Connected!");

    // Define User schema inline to avoid ESM issues
    const UserSchema = new mongoose.Schema({
      name: String,
      phone: { type: String, unique: true },
      password: String,
      role: { type: String, enum: ["admin", "student"], default: "student" },
    }, { timestamps: true });

    const User = mongoose.models.User || mongoose.model("User", UserSchema);

    // Check if admin exists
    const existing = await User.findOne({ phone: ADMIN_PHONE });
    if (existing) {
      console.log("Admin already exists with phone:", ADMIN_PHONE);
      console.log("Done!");
      process.exit(0);
    }

    // Create admin
    const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 10);
    await User.create({
      name: ADMIN_NAME,
      phone: ADMIN_PHONE,
      password: hashedPassword,
      role: "admin",
    });

    console.log("Admin created!");
    console.log("Phone:", ADMIN_PHONE);
    console.log("Password:", ADMIN_PASSWORD);
    console.log("Done!");
    process.exit(0);
  } catch (error) {
    console.error("Seed error:", error);
    process.exit(1);
  }
}

seed();
