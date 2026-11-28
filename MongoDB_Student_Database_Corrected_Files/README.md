# MongoDB Student Database Management System

## ADBMS Capstone Project

### Objective
To create a simple database for storing and managing student information using MongoDB.

### Technology
- MongoDB Atlas
- MongoDB Data Explorer
- MongoDB Query Language (MQL)

## Database Details
- **Database:** `CollegeDB`
- **Collection:** `Students`

## Student Document Fields

| Field | Type | Description |
|---|---|---|
| `rollNo` | Number | Student roll number |
| `name` | String | Student name |
| `course` | String | MCA or BCA |
| `semester` | Number | Semester number |
| `marks` | Number | Student marks |
| `city` | String | Student city |

MongoDB automatically creates an `_id` field for every document.

## Actual Dataset and Changes

The project began with 10 student records. During execution:
- Bharat Phalswal (roll number 101) was updated from **85** to **95** marks.
- Anjali Mishra (roll number 106) was deleted.
- The final collection therefore contains **9 student records**.

### Final records in the collection

| Roll No. | Student | Course | Sem. | Marks | City |
|---:|---|---|---:|---:|---|
| 101 | Bharat Phalswal | MCA | 1 | 95 | Delhi |
| 102 | Aditya Kataria | MCA | 1 | 92 | Jhajjar |
| 103 | Himanshu Chauhan | BCA | 3 | 86 | Bhora Kalan |
| 104 | Uttam Singh | MCA | 1 | 88 | Bareilly |
| 105 | Yagyadutt Mishra | BCA | 5 | 69 | Patna |
| 107 | Ayush Tailor | BCA | 3 | 72 | Jaipur |
| 108 | Vaibhav Rajput | MCA | 1 | 81 | Shimla |
| 109 | Vikas Yadav | BCA | 5 | 90 | Patna |
| 110 | Pooja Roy | MCA | 1 | 78 | Kolkata |

## Operations Demonstrated

1. Database and collection creation.
2. Insertion of 10 student documents.
3. Displaying all records with `find()`.
4. Searching by student name and roll number.
5. Updating marks with `updateOne()` and `$set`.
6. Deleting roll number 106 with `deleteOne()`.
7. Filtering records using `$gt`.
8. Sorting records using `sort()`.
9. Aggregating average marks using `$group`, `$avg`, and `$sum`.

## Aggregation Result

The aggregation was performed after the update and deletion. It uses the final 9 records.

- **Total students:** 9
- **Total marks:** 751
- **Average marks:** 83.4444444444 (approximately **83.44**)

## Project Structure

```text
MongoDB_Student_Database/
├── README.md
├── documentation/
│   └── Student_Database_Project_Report.pdf
├── screenshots/
│   └── execution screenshots
└── queries/
    └── MongoDB_Commands.js
```

## How to Use the Commands File

Open `queries/MongoDB_Commands.js` in a text editor and use it as the command reference for the project.

**Important:** The script documents the original 10-record insertion followed by the update and deletion. Your Atlas collection already contains the final 9 records. Do not rerun the insertion, update, or delete operations on the completed live database unless you intentionally reset it. Running the delete operation again will simply find no matching roll number 106.

## Conclusion

This project demonstrates MongoDB database and collection creation, document insertion, retrieval, searching, updating, deletion, filtering, sorting, and aggregation. It provides practical experience with MongoDB's document-oriented data model and query operations.

---
**Project:** ADBMS Capstone — Student Database Management System Using MongoDB
