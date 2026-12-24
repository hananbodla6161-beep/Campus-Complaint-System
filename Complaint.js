import mongoose from "mongoose";

const complaintSchema = new mongoose.Schema(
  {
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    studentName: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ["Classrooms", "Laboratories", "Furniture", "Electricity", "Internet"],
      required: true,
    },
    location: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ["Pending", "In Progress", "Resolved"],
      default: "Pending",
    },
    adminRemarks: { type: String, default: "", trim: true },
  },
  { timestamps: true }
);

export default mongoose.model("Complaint", complaintSchema);