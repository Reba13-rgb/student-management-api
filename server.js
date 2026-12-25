
const express = require("express");

const app = express();

// Temporary student storage
let students = [];

// Middleware
app.use(express.json());

// HOME route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Student Management API is running"
    });
});

// CREATE a new student
app.post("/students", (req, res) => {
    const { name, age, department } = req.body;

    if (!name || !age || !department) {
        return res.status(400).json({
            message: "Name, age, and department are required"
        });
    }

    const newStudent = {
        id: students.length + 1,
        name: name,
        age: age,
        department: department
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student created successfully",
        student: newStudent
    });
});

// READ all students
app.get("/students", (req, res) => {
    res.status(200).json({
        message: "Students retrieved successfully",
        students: students
    });
});
// READ one student by ID
app.get("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(
        (student) => student.id === id
    );

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.status(200).json({
        message: "Student retrieved successfully",
        student: student
    });
});

// UPDATE a student
app.put("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(
        (student) => student.id === id
    );

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    const { name, age, department } = req.body;

    student.name = name || student.name;
    student.age = age || student.age;
    student.department = department || student.department;

    res.status(200).json({
        message: "Student updated successfully",
        student: student
    });
});
// DELETE a student
app.delete("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    const studentIndex = students.findIndex(
        (student) => student.id === id
    );

    if (studentIndex === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    const deletedStudent = students.splice(studentIndex, 1);

    res.status(200).json({
        message: "Student deleted successfully",
        student: deletedStudent[0]
    });
});

// Start server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
