// ADBMS Capstone: Student Database Management System
// Database: CollegeDB
// Collection: Students
//
// This script reproduces the PROJECT WORKFLOW in the correct order:
// 1) Insert the original 10 records
// 2) Update Bharat Phalswal's marks from 85 to 95
// 3) Demonstrate search, filtering and sorting
// 4) Delete Anjali Mishra (rollNo 106)
// 5) Calculate the average for the final 9 records
//
// IMPORTANT:
// Your Atlas database has ALREADY been populated, updated and had rollNo 106
// deleted. Do not rerun the insert/update/delete blocks on that live database
// unless you first reset it. The script below is for documentation/reproduction.

use("CollegeDB");

// Create collection only if it does not already exist.
if (!db.getCollectionNames().includes("Students")) {
  db.createCollection("Students");
}

// STEP 1 — INSERT THE ORIGINAL 10 STUDENT RECORDS
// Initial value for Bharat (rollNo 101) is 85, before the update.
// Anjali (rollNo 106) is included here because she was present before deletion.
// MongoDB will generate _id values automatically.
const initialStudents = [
  { rollNo: 101, name: "Bharat Phalswal", course: "MCA", semester: 1, marks: 85, city: "Delhi" },
  { rollNo: 102, name: "Aditya Kataria", course: "MCA", semester: 1, marks: 92, city: "Jhajjar" },
  { rollNo: 103, name: "Himanshu Chauhan", course: "BCA", semester: 3, marks: 86, city: "Bhora Kalan" },
  { rollNo: 104, name: "Uttam Singh", course: "MCA", semester: 1, marks: 88, city: "Bareilly" },
  { rollNo: 105, name: "Yagyadutt Mishra", course: "BCA", semester: 5, marks: 69, city: "Patna" },
  { rollNo: 106, name: "Anjali Mishra", course: "MCA", semester: 1, marks: 95, city: "Darbhanga" },
  { rollNo: 107, name: "Ayush Tailor", course: "BCA", semester: 3, marks: 72, city: "Jaipur" },
  { rollNo: 108, name: "Vaibhav Rajput", course: "MCA", semester: 1, marks: 81, city: "Shimla" },
  { rollNo: 109, name: "Vikas Yadav", course: "BCA", semester: 5, marks: 90, city: "Patna" },
  { rollNo: 110, name: "Pooja Roy", course: "MCA", semester: 1, marks: 78, city: "Kolkata" }
];

// Run insertion only when the collection is empty.
if (db.Students.countDocuments() === 0) {
  db.Students.insertMany(initialStudents);
}

// STEP 2 — DISPLAY ALL RECORDS
db.Students.find();

// STEP 3 — SEARCH BY NAME
db.Students.find({ name: "Bharat Phalswal" });

// STEP 4 — SEARCH BY ROLL NUMBER
db.Students.find({ rollNo: 101 });

// STEP 5 — UPDATE BHARAT'S MARKS FROM 85 TO 95
db.Students.updateOne(
  { rollNo: 101 },
  { $set: { marks: 95 } }
);

// Verify the update.
db.Students.find({ rollNo: 101 });

// STEP 6 — FILTER STUDENTS SCORING MORE THAN 82
db.Students.find({ marks: { $gt: 82 } });

// STEP 7 — SORT BY MARKS, HIGHEST TO LOWEST
db.Students.find().sort({ marks: -1 });

// STEP 8 — DELETE ANJALI MISHRA (ROLL NUMBER 106)
// This matches the deletion actually performed in the project.
db.Students.deleteOne({ rollNo: 106 });

// Verify deletion (expected: no matching document).
db.Students.find({ rollNo: 106 });

// STEP 9 — AGGREGATION ON THE FINAL 9 RECORDS
db.Students.aggregate([
  {
    $group: {
      _id: null,
      averageMarks: { $avg: "$marks" },
      totalStudents: { $sum: 1 }
    }
  }
]);

// Final verification (expected count: 9).
db.Students.countDocuments();
