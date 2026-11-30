import "./loadEnvironment.mjs";
import mongoose from "mongoose";
import { connectDB } from "./db/connect.mjs";
import Course from "./models/Course.mjs";
import Module from "./models/Module.mjs";


// [name, year, semester, credits, realCode?]
const softwareModules = [
// Year 1
  ["Personal Development", 1, 1, 5, "COMM06050"],
  ["Computer Systems", 1, 1, 5, "COMP06267"],
  ["Introduction to Programming 1", 1, 1, 10, "COMP06235"],
  ["Design Thinking", 1, 1, 5, "COMP06217"],
  ["Mathematics 1", 1, 1, 5, "MATH06089"],
  ["Internet of Things", 1, 2, 5, "COMP06208"],
  ["Operating Systems and Networks", 1, 2, 5, "COMP06256"],
  ["Introduction to Programming 2", 1, 2, 10, "COMP06236"],
  ["Mathematics 2", 1, 2, 5, "MATH06090"],
  ["Web Design Fundamentals", 1, 2, 5, "COMP06294"],
  // Year 2
  ["Client Side Scripting", 2, 1, 5, "COMP06243"],
  ["Object Oriented Programming", 2, 1, 5, "COMP06240"],
  ["Web Design and Development", 2, 1, 5, "COMP06265"],
  ["Software Engineering 1 Analysis", 2, 1, 5, "COMP06174"],
  ["Introduction to Database Technology", 2, 1, 5, "COMP06254"],
  ["Mathematics 3", 2, 1, 5, "MATH06091"],
  ["Object Oriented Development", 2, 2, 5, "COMP06241"],
  ["Web Programming 1", 2, 2, 5, "COMP06263"],
  ["Software Quality and Testing", 2, 2, 5, "COMP06242"],
  ["Introduction to Database Management", 2, 2, 5, "COMP06257"],
  ["Mathematics 4", 2, 2, 5, "MATH06092"],
  ["Introduction to Cloud Computing", 2, 2, 5, "COMP06274"],
  // Year 3
  ["Rich Application Development 301", 3, 1, 5, "COMP07105"],
  ["Mobile Application Development", 3, 1, 5, "COMP07170"],
  ["Software Project Management", 3, 1, 5, "COMP07166"],
  ["Professional Development", 3, 1, 5, "CRR07008"],
  ["Web Programming 2", 3, 1, 5, "COMP07180"],
  ["Open Stack Development", 3, 2, 5, "COMP07172"],
  ["Rich Application Development 302", 3, 2, 5, "COMP07106"],
  ["Database Programming", 3, 2, 5, "COMP07176"],
  ["Project 300", 3, 2, 10, "COMP07147"],
  ["Work Experience", 3, 2, 10, "COMP07128"],
  // Year 4 (placeholder codes until real ones are known)
  ["Strategic Technology Management", 4, 1, 5, "TBC-401"],
  ["Artificial Intelligence", 4, 1, 5, "TBC-402"],
  ["Startup Engineering", 4, 1, 5, "TBC-403"],
  ["Data Analytics", 4, 1, 5, "TBC-404"],
  ["Secure Software Development", 4, 1, 5, "TBC-405"],
  ["Machine Learning", 4, 2, 5, "TBC-406"],
  ["User Experience (UX)", 4, 2, 5, "TBC-407"],
  ["Advanced Programming", 4, 2, 5, "TBC-408"],
  ["Software Application Security Testing", 4, 2, 5, "TBC-409"],
  ["Advanced Database Concepts", 4, 2, 5, "TBC-410"],
];
const healthModules = [
  // Year 1
  ["Applied Biological Sciences 1", 1, 1, 10, "BIOL06051"],
  ["Foundations of Communication", 1, 1, 5, "COMM06083"],
  ["Health and Health Promotion 1", 1, 1, 5, "HLTH06073"],
  ["Professional Foundations of Nursing", 1, 1, 5, "NURS06017"],
  ["Theory and Practice of Nursing 1", 1, 2, 15, "NURS06014"],
  ["Nursing Practice and Clinical Decision Making 1", 1, 2, 10, "NURS06015"],
  ["Nursing Practice Skills 1", 1, 2, 5, "NURS06016"],
  ["Applied Social Sciences 1", 1, 2, 5, "SOC06027"],
  // Year 2
  ["Applied Biological Sciences 2", 2, 1, 10, "BIOL06036"],
  ["Health and Health Promotion 2", 2, 1, 5, "HLTH06066"],
  ["Principles of Pharmacology", 2, 1, 5, "PHAR06005"],
  ["Introduction to Research", 2, 1, 5, "RSCH06007"],
  ["Theory and Practice of Nursing 2", 2, 2, 15, "NURS06005"],
  ["Nursing Practice and Clinical Decision Making 2", 2, 2, 10, "NURS06006"],
  ["Nursing Practice Skills 2", 2, 2, 5, "NURS06007"],
  ["Applied Social Sciences 2", 2, 2, 5, "SOC06023"],
  // Year 3
  ["Applied Biological Sciences 3", 3, 1, 5, "BIOL07014"],
  ["Health and Health Promotion 3", 3, 1, 5, "HLTH07046"],
  ["Older Person Care", 3, 1, 5, "NURS07004"],
  ["Applied Social Sciences 3", 3, 1, 10, "SOC07019"],
  ["Theory and Practice of Nursing 3", 3, 2, 15, "NURS07001"],
  ["Nursing Practice and Clinical Decision Making 3", 3, 2, 10, "NURS07002"],
  ["Nursing Practice Skills 3", 3, 2, 5, "NURS07003"],
  ["Nursing Leadership 1", 3, 2, 5, "NURS07005"],
  // Year 4
  ["Integrated Care and Quality", 4, 1, 30, "HLTH08071"],
  ["Theory and Practice of Nursing 4", 4, 2, 10, "NURS08041"],
  ["Nursing Practice Skills 4", 4, 2, 5, "NURS08043"],
  ["Research for Nursing Practice", 4, 2, 10, "NURS08044"],
  ["Nursing Leadership 2", 4, 2, 5, "NURS08045"],
];

//  (programme SG_SHEAL_H08) 
const fitnessModules = [
  // Year 1
  ["Human Biology", 1, 1, 5, "BIOL06018"],
  ["Foundation Chemistry", 1, 1, 5, "CHEM06028"],
  ["Health Communications", 1, 1, 5, "COMM06055"],
  ["Information Technology 1", 1, 1, 5, "COMP06170"],
  ["Introduction to Health and Fitness", 1, 1, 5, "HLTH06025"],
  ["Mathematics for Science 1", 1, 1, 5, "MATH06071"],
  ["Information Technology 2", 1, 2, 5, "COMP06171"],
  ["Introduction to Kinesiology and Exercise Instruction", 1, 2, 5, "HLTH06022"],
  ["Facilitation and Group Work Skills 1", 1, 2, 5, "HLTH06029"],
  ["Health Promotion Practice 1", 1, 2, 5, "HLTH06039"],
  ["Determinants of Health 1", 1, 2, 5, "HLTH06040"],
  ["Human Anatomy and Physiology 1", 1, 2, 5, "PSYG06004"],
  // Year 2
  ["Health Biochemistry 1", 2, 1, 5, "BIOC06009"],
  ["Determinants of Health 2", 2, 1, 5, "HLTH06021"],
  ["Functional Anatomy and Kinesiology", 2, 1, 5, "HLTH06024"],
  ["Health Psychology", 2, 1, 5, "HLTH06035"],
  ["Physical Testing and Evaluation", 2, 1, 5, "HLTH06037"],
  ["Biomechanics of Human Movement", 2, 1, 5, "HLTH06041"],
  ["Health Biochemistry 2", 2, 2, 5, "BIOC06010"],
  ["Promoting Healthy Behaviours", 2, 2, 5, "HLTH06042"],
  ["Health Microbiology", 2, 2, 5, "MCRO06010"],
  ["Human Anatomy and Physiology 2", 2, 2, 5, "PSYG06002"],
  ["Exercise Physiology 1", 2, 2, 5, "PSYG06005"],
  ["Research Methods 1", 2, 2, 5, "RSCH06004"],
  // Year 3
  ["Physical Activity Across the Lifespan", 3, 1, 5, "HLTH07030"],
  ["Health Promotion Practice 2", 3, 1, 5, "HLTH07031"],
  ["Public Health Practice", 3, 1, 10, "HLTH07032"],
  ["Human Nutrition 1", 3, 1, 5, "SCI07004"],
  ["Resistance Training and Programme Design", 3, 1, 5, "HLTH07033"],
  ["Health Statistics and Data Analysis", 3, 2, 5, "MATH07026"],
  ["Health Science Project", 3, 2, 10, "PROJ07038"],
  ["Exercise Physiology 2", 3, 2, 5, "PSYG07002"],
  ["Research Methods 2", 3, 2, 5, "RSCH07009"],
  ["Human Nutrition 2", 3, 2, 5, "SCI07002"],
  // Year 4
  ["Enterprise and Innovation in Health", 4, 1, 5, "ENTR08006"],
  ["Clinical Exercise Prescription", 4, 1, 5, "HLTH08026"],
  ["Physical Activity Project Management", 4, 1, 5, "HLTH08027"],
  ["Applied Epidemiology", 4, 1, 5, "HLTH08030"],
  ["Exercise as Medicine", 4, 1, 5, "HLTH08031"],
  ["Personal Training", 4, 1, 5, "HLTH08032"],
  ["Settings Based Approach to Physical Activity", 4, 2, 5, "HLTH08034"],
  ["Qualitative Research Methodologies", 4, 2, 5, "HLTH08035"],
  ["Facilitation and Group Work Skills 2", 4, 2, 5, "HLTH08040"],
  ["Applied Statistics in Public Health", 4, 2, 5, "MATH08009"],
  ["Work Placement", 4, 2, 10, "WORK08016"],
  ["Promoting Health in Specific Population Groups", 4, 2, 5, "HLTH08023"],
];
const courses = [
  {
    course: {
    code : "AU957",
    name: "BSc (Hons) Software Development",
    department: "Computing",
    campus: "Sligo",
 },
    modules: softwareModules,
  },
  {
    course: {
      code: "SG_NHEAM_H08",
      name: "BSc (Hons) Health Sciences",
      department: "Nursing and Health Sciences",
      campus: "Sligo",
    },
    modules: healthModules,
  },
  {
    course: {
      code: "SG_SHEAL_H08",
      name: "BSc (Hons) Health Science and Physical Activity",
      department: "Health and Nutritional Sciences",
      campus: "Sligo",
    },
    modules: fitnessModules,
  },
];


try {
  await connectDB();

 for (const { course, modules } of courses) {
  const savedCourse = await Course.findOneAndUpdate(
    { code: course.code },
    course,
    { upsert: true, new: true, runValidators: true }
  );

  // Create or update each module and link it to the course
  const ops = modules.map(([name, year, semester, credits, code]) => ({
    updateOne: {
      filter: { code },
      update: {
        $set: { code, name, year, semester, credits },
        $addToSet: { courseIds: savedCourse._id },
      },
      upsert: true,
    },
  }));

  const result = await Module.bulkWrite(ops);
   console.log(`${savedCourse.name}: ${result.upsertedCount} modules created, ${result.modifiedCount} updated`);
  }

  await Promise.all([Course.syncIndexes(), Module.syncIndexes()]);
} catch (err) {
  console.error("Seeding failed:", err.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}