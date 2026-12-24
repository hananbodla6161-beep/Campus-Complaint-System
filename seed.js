import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "./models/User.js";
import Complaint from "./models/Complaint.js";

const MONGO_URI = "mongodb://127.0.0.1:27017/campus_complaints";

async function seed() {
  await mongoose.connect(MONGO_URI);

  await User.deleteMany({});
  await Complaint.deleteMany({});

  const adminPass = await bcrypt.hash("admin123", 10);
  const studentPass = await bcrypt.hash("student123", 10);

  const admin = await User.create({
    name: "Campus Maintenance Admin",
    email: "admin@campus.edu",
    password: adminPass,
    role: "admin",
  });

  const student = await User.create({
    name: "Ali Raza",
    email: "student@campus.edu",
    password: studentPass,
    role: "student",
  });

  await Complaint.insertMany([
    {
      studentId: student._id,
      studentName: student.name,
      title: "Lab 2 internet connection dropping",
      category: "Internet",
      location: "Lab 2, CS Block",
      description: "Wi-Fi disconnects every 10 minutes during practical lab.",
      status: "Pending",
      adminRemarks: "",
    },
    {
      studentId: student._id,
      studentName: student.name,
      title: "Room 103 fan switch loose",
      category: "Electricity",
      location: "Room 103, Main Block",
      description: "Wall switch sparks slightly when turned on.",
      status: "In Progress",
      adminRemarks: "Electrician assigned for afternoon visit.",
    },
  ]);

  console.log("Seed completed: Admin & Student accounts and sample complaints created.");
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error("Seed error:", err);
  process.exit(1);
});