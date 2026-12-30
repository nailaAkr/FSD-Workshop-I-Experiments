const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();

app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URL)
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

// Create Student Schema
const studentSchema = new mongoose.Schema({
    name: String,
    course: String,
    age: Number
});

// Create Student Model
const Student = mongoose.model('Student', studentSchema);

// GET - Display all students
app.get('/students', async (req, res) => {
    const students = await Student.find();
    res.json(students);
});

// POST - Add a student
app.post('/students', async (req, res) => {
    const student = await Student.create(req.body);
    res.status(201).json(student);
});

// PUT - Update a student
app.put('/students/:id', async (req, res) => {
    const student = await Student.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    if (!student) {
        return res.status(404).send("Student not found");
    }

    res.json(student);
});

// DELETE - Delete a student
app.delete('/students/:id', async (req, res) => {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
        return res.status(404).send("Student not found");
    }

    res.send("Student deleted successfully");
});

// Start server
app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});