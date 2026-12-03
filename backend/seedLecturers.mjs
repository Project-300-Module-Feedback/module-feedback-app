import "./loadEnvironment.mjs";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { connectDB } from "./db/connect.mjs";
import User from "./models/User.mjs";
import Course from "./models/Course.mjs";

const password = process.env.SEED_PASSWORD || "demo12345";

// one demo lecturer for each course, matches the demo students in seedStudents.mjs
const lecturers = [
  { email: "software@atu.ie", courseCode: "AU957" },                // Software Development (same course as s00000001)
  { email: "healthscience@atu.ie", courseCode: "SG_NHEAM_H08" },    // Health Sciences (same course as s00000002)
  { email: "physicalactivity@atu.ie", courseCode: "SG_SHEAL_H08" }, // Health Science and Physical Activity (same course as s00000003)
];

try {
  await connectDB();
  const passwordHash = await bcrypt.hash(password, 10);

  for (const lecturer of lecturers) {
    const course = await Course.findOne({ code: lecturer.courseCode });
    if (!course) throw new Error(`Course ${lecturer.courseCode} not found. Run seed.mjs first.`);

    await User.findOneAndUpdate(
      { email: lecturer.email },
      { email: lecturer.email, passwordHash, role: "lecturer", verified: true, courseId: course._id },
      { upsert: true }
    );
    console.log(`${lecturer.email} -> ${course.name}`);
  }
} catch (err) {
  console.error("Seeding lecturers failed:", err.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}