const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

// Student Schema
const studentSchema = new mongoose.Schema({
    name: String,
    course: String,
    age: Number
});

const Student = mongoose.model('Student', studentSchema);

// GET all students
app.get('/students', async (req, res) => {
    const students = await Student.find();
    res.json(students);
});

// POST a student
app.post('/students', async (req, res) => {
    const student = await Student.create(req.body);
    res.status(201).json(student);
});

// PUT update student
app.put('/students/:id', async (req, res) => {
    const student = await Student.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    if (!student) return res.status(404).send('Student not found');

    res.json(student);
});

// DELETE student
app.delete('/students/:id', async (req, res) => {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) return res.status(404).send('Student not found');

    res.send('Student deleted successfully');
});

// Connect MongoDB and start server
mongoose.connect(process.env.MONGO_URL)
    .then(() => {
        console.log('MongoDB Connected');
        app.listen(process.env.PORT || 5001, () => {
            console.log('Server running on port 5001');
        });
    })
    .catch(err => console.log(err));