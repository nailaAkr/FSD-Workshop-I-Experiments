const db = db.getSiblingDB("studentDB");

// Insert five student records
db.students.insertMany([
    { name: "Naila", age: 21, course: "ELCE" },
    { name: "Ayesha", age: 19, course: "CSE" },
    { name: "Sara", age: 22, course: "IT" },
    { name: "Ali", age: 20, course: "CSE" },
    { name: "Rahul", age: 23, course: "ELCE" }
]);

// Find students older than 20
db.students.find({ age: { $gt: 20 } });

// Update student's age
db.students.updateOne(
    { name: "Ayesha" },
    { $set: { age: 21 } }
);

// Delete one student
db.students.deleteOne({ name: "Ali" });