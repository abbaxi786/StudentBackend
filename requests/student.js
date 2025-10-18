import express from 'express';
import Student from '../models/students.model.js';

const studentRouter = express.Router();

// ✅ CREATE a new student
studentRouter.post('/api/students', async (req, res) => {
  try {
    const { name, dateofbirth, email, user, image } = req.body;

    if (!name || !dateofbirth || !email || !user) {
      return res.status(400).json({ message: "Name, DOB, Email, and User are required" });
    }

    // Prevent duplicate email for same user
    const existing = await Student.findOne({ email, user });
    if (existing) {
      return res.status(400).json({ message: "Student with this email already exists for this user" });
    }

    const newStudent = new Student({
      name,
      dateofbirth,
      email,
      user,
      image: image || "https://via.placeholder.com/150",
    });

    await newStudent.save();

    res.status(201).json({
      message: "✅ Student created successfully",
      student: newStudent,
    });
  } catch (error) {
    console.error("❌ Error creating student:", error);
    res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
});


// ✅ GET all students for a specific user
studentRouter.get('/api/getStudents/:userid', async (req, res) => {
  try {
    const { userid } = req.params;
    const students = await Student.find({ user: userid })
      .populate('user', '_id username');

    res.status(200).json({
      message: "✅ Students retrieved successfully",
      students: students || [],
    });
  } catch (error) {
    console.error("❌ Error retrieving students:", error);
    res.status(500).json({ message: "Internal server error", error });
  }
});


// ✅ GET student names only (for dropdowns)
studentRouter.get('/apis/getStudentNames/:userid', async (req, res) => {
  try {
    const { userid } = req.params;
    const students = await Student.find({ user: userid }, '_id name');

    // Always return an array, even if empty
    res.status(200).json({
      message: "✅ Student names retrieved successfully",
      students: students || [],
    });
  } catch (error) {
    console.error("❌ Error retrieving student names:", error);
    res.status(500).json({ message: "Internal server error", error });
  }
});


// ✅ GET all students (admin or testing route)
studentRouter.get('/api/getstudents', async (req, res) => {
  try {
    const students = await Student.find()
      .populate('user', '_id username');

    res.status(200).json({
      message: "✅ All students retrieved successfully",
      students: students || [],
    });
  } catch (error) {
    console.error("❌ Error retrieving students:", error);
    res.status(500).json({ message: "Internal server error", error });
  }
});


// ✅ UPDATE a student
studentRouter.put('/api/updatestudents/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const newData = req.body;

    const updatedStudent = await Student.findByIdAndUpdate(id, newData, { new: true });
    if (!updatedStudent) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json({
      message: "✅ Student updated successfully",
      student: updatedStudent,
    });
  } catch (error) {
    console.error("❌ Error updating student:", error);
    res.status(500).json({ message: "Internal server error", error });
  }
});


// ✅ DELETE a student
studentRouter.delete('/api/deletestudents/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const deletedStudent = await Student.findByIdAndDelete(id);

    if (!deletedStudent) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json({
      message: "✅ Student deleted successfully",
      student: deletedStudent,
    });
  } catch (error) {
    console.error("❌ Error deleting student:", error);
    res.status(500).json({ message: "Internal server error", error });
  }
});

export default studentRouter;
