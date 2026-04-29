"use server";

import connectDB from "@/lib/mongodb";
import Payment from "@/models/Payment";
import Student from "@/models/Student";
import { getSession } from "@/lib/session";
import { revalidatePath } from "next/cache";

export async function recordPayment(prevState, formData) {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    return { error: "Not allowed" };
  }

  const studentId = formData.get("studentId")?.toString();
  const amount = parseFloat(formData.get("amount"));
  const forMonth = formData.get("forMonth")?.toString().trim();
  const paymentMode = formData.get("paymentMode")?.toString() || "Cash";
  const notes = formData.get("notes")?.toString().trim() || "";

  if (!studentId || !amount || !forMonth) {
    return { error: "Please fill student, amount, and month" };
  }

  if (amount <= 0) {
    return { error: "Amount must be more than 0" };
  }

  try {
    await connectDB();

    const student = await Student.findById(studentId);
    if (!student) return { error: "Student not found" };

    // Calculate current month's paid amount to see how much is due
    const existingPayments = await Payment.find({ studentId, forMonth });
    const totalPaidThisMonth = existingPayments.reduce((sum, p) => sum + p.amount, 0);
    const due = (student.monthlyFee || 0) - totalPaidThisMonth;

    if (amount > due && due > 0) {
      return { error: `Amount exceeds due fees (₹${due})` };
    }

    const payment = await Payment.create({
      studentId,
      amount,
      forMonth,
      paymentMode,
      notes,
    });

    // Update total paid for the student
    await Student.findByIdAndUpdate(studentId, {
      $inc: { totalPaid: amount },
    });

    revalidatePath("/admin/fees");
    revalidatePath("/admin");
    revalidatePath(`/admin/students/${studentId}`);
    return { success: `Payment of ₹${amount} recorded! Receipt: ${payment.receiptNumber}` };
  } catch (error) {
    console.error("Record payment error:", error);
    return { error: `Failed to record payment: ${error.message}` };
  }
}

export async function getPayments(studentId = null, month = null) {
  const session = await getSession();
  if (!session) return [];

  try {
    await connectDB();
    let query = {};

    if (studentId) {
      query.studentId = studentId;
    }

    if (month) {
      query.forMonth = month;
    }

    // If student, only show their payments
    if (session.role === "student") {
      const student = await Student.findOne({ userId: session.userId });
      if (!student) return [];
      query.studentId = student._id;
    }

    const payments = await Payment.find(query)
      .populate("studentId", "name phone className batchTime")
      .sort({ paidAt: -1 })
      .lean();

    return JSON.parse(JSON.stringify(payments));
  } catch (error) {
    console.error("Get payments error:", error);
    return [];
  }
}

export async function getFeeOverview(month = null) {
  const session = await getSession();
  if (!session || session.role !== "admin") return null;

  try {
    await connectDB();

    const now = new Date();
    const targetMonth = month || now.toLocaleString("default", { month: "long", year: "numeric" });

    const students = await Student.find({ status: "active" }).lean();
    const payments = await Payment.find({ forMonth: targetMonth }).lean();

    const paidStudentIds = payments.map((p) => p.studentId.toString());

    const overview = students.map((student) => {
      const studentPayments = payments.filter(
        (p) => p.studentId.toString() === student._id.toString()
      );
      const paidAmount = studentPayments.reduce((sum, p) => sum + p.amount, 0);

      return {
        _id: student._id,
        name: student.name,
        phone: student.phone,
        className: student.className,
        batchTime: student.batchTime,
        monthlyFee: student.monthlyFee || 0,
        paidAmount,
        isPaid: paidAmount >= (student.monthlyFee || 0) && student.monthlyFee > 0,
        payments: studentPayments,
      };
    });

    const totalCollected = payments.reduce((sum, p) => sum + p.amount, 0);
    const totalExpected = students.reduce((sum, s) => sum + (s.monthlyFee || 0), 0);

    return JSON.parse(
      JSON.stringify({
        month: targetMonth,
        overview,
        totalCollected,
        totalExpected,
        paidCount: overview.filter((s) => s.isPaid).length,
        pendingCount: overview.filter((s) => !s.isPaid).length,
      })
    );
  } catch (error) {
    console.error("Fee overview error:", error);
    return null;
  }
}

export async function markAllPaid(month) {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    return { error: "Not allowed" };
  }

  try {
    await connectDB();

    const now = new Date();
    const targetMonth = month || now.toLocaleString("default", { month: "long", year: "numeric" });

    const students = await Student.find({ status: "active" }).lean();
    const existingPayments = await Payment.find({ forMonth: targetMonth }).lean();
    const paidStudentIds = existingPayments.map((p) => p.studentId.toString());

    // Find students who haven't paid
    const unpaidStudents = students.filter(
      (s) => !paidStudentIds.includes(s._id.toString()) && s.monthlyFee > 0
    );

    // Create payments for unpaid students
    const paymentPromises = unpaidStudents.map((student) =>
      Payment.create({
        studentId: student._id,
        amount: student.monthlyFee,
        forMonth: targetMonth,
        paymentMode: "Cash",
        notes: "Marked as paid by admin",
      })
    );

    await Promise.all(paymentPromises);

    // Update totalPaid for each student
    const updatePromises = unpaidStudents.map((student) =>
      Student.findByIdAndUpdate(student._id, {
        $inc: { totalPaid: student.monthlyFee },
      })
    );

    await Promise.all(updatePromises);

    revalidatePath("/admin/fees");
    revalidatePath("/admin");
    return { success: `Marked ${unpaidStudents.length} students as paid for ${targetMonth}` };
  } catch (error) {
    console.error("Mark all paid error:", error);
    return { error: "Failed to mark all as paid" };
  }
}

export async function getStudentFeeHistory() {
  const session = await getSession();
  if (!session || session.role !== "student") return [];

  try {
    await connectDB();
    const student = await Student.findOne({ userId: session.userId });
    if (!student) return [];

    const payments = await Payment.find({ studentId: student._id })
      .sort({ paidAt: -1 })
      .lean();

    return JSON.parse(JSON.stringify(payments));
  } catch (error) {
    console.error("Student fee history error:", error);
    return [];
  }
}
