import { getSession } from "@/lib/session";
import connectDB from "@/lib/mongodb";
import Student from "@/models/Student";
import StudentLayoutClient from "./StudentLayoutClient";

export default async function StudentLayout({ children }) {
  const session = await getSession();
  await connectDB();
  
  // Check if profile is complete
  const student = await Student.findOne({ userId: session?.userId }).lean();
  const hasProfile = !!student;

  return (
    <StudentLayoutClient hasProfile={hasProfile}>
      {children}
    </StudentLayoutClient>
  );
}
