import "./loadEnvironment.mjs";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { connectDB } from "./db/connect.mjs";
import User from "./models/User.mjs";
import Course from "./models/Course.mjs";

const password = process.env.SEED_PASSWORD || "demo12345";

const students = [
  { email: "s00000001@atu.ie", courseCode: "AU957", year: 2 },        // Software Development, Year 2
  { email: "s00000002@atu.ie", courseCode: "SG_NHEAM_H08", year: 1 }, // Health Sciences, Year 1
  { email: "s00000003@atu.ie", courseCode: "SG_SHEAL_H08", year: 3 }, // Health Science and Physical Activity, Year 3
];

try {
  await connectDB();
  const passwordHash = await bcrypt.hash(password, 10);

  for (const student of students) {
    const course = await Course.findOne({ code: student.courseCode });
    if (!course) throw new Error(`Course ${student.courseCode} not found. Run seed.mjs first.`);

  
    await User.findOneAndUpdate(
      { email: student.email },
      { email: student.email, passwordHash, role: "student", verified: true, courseId: course._id, year: student.year },
      { upsert: true }
    );
    console.log(`${student.email} -> ${course.name}, Year ${student.year}`);
  }
} catch (err) {
  console.error("Seeding students failed:", err.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}