import mongoose from "mongoose";

const StudentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    name: {
      type: String,
      required: [true, "Student name is required"],
      trim: true,
    },
    fatherName: {
      type: String,
      trim: true,
      default: "",
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
    },
    className: {
      type: String,
      trim: true,
      default: "",
    },
    batchTime: {
      type: String,
      trim: true,
      default: "",
    },
    address: {
      type: String,
      trim: true,
      default: "",
    },
    group: { type: String, trim: true, default: "" },
    dob: { type: String, trim: true, default: "" },
    medium: { type: String, trim: true, default: "" },
    school: { type: String, trim: true, default: "" },
    studentType: { type: String, trim: true, default: "" },
    religion: { type: String, trim: true, default: "" },
    category: { type: String, trim: true, default: "" },
    fatherOccupation: { type: String, trim: true, default: "" },
    altPhone: { type: String, trim: true, default: "" },
    subjects: { type: [String], default: [] },
    tenthPercentage: { type: Number, default: null },
    photo: { type: String, default: "" },
    monthlyFee: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },
    totalPaid: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const Student = mongoose.models.Student || mongoose.model("Student", StudentSchema);

export default Student;
