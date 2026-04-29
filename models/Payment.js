import mongoose from "mongoose";

const PaymentSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },
    amount: {
      type: Number,
      required: [true, "Amount is required"],
    },
    forMonth: {
      type: String,
      required: [true, "Month is required"],
      trim: true,
    },
    paymentMode: {
      type: String,
      enum: ["Cash", "Online", "UPI", "Other"],
      default: "Cash",
    },
    receiptNumber: {
      type: String,
      trim: true,
    },
    notes: {
      type: String,
      trim: true,
      default: "",
    },
    paidAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

// Auto-generate receipt number before saving
PaymentSchema.pre("save", function () {
  if (!this.receiptNumber) {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    this.receiptNumber = `RCT-${timestamp}-${random}`;
  }
});

const Payment = mongoose.models.Payment || mongoose.model("Payment", PaymentSchema);

export default Payment;
