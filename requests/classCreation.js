import express from 'express';
import Class from '../models/class.model.js';
// import Teacher from '../models/teacher.model.js';
// import Student from '../models/students.model.js';
// import Subject from '../models/subject.model.js';

const classCreationRouter = express.Router();


// ✅ Create a new class
classCreationRouter.post('/api/classes', async (req, res) => {
  try {
    const { name, teacher, students, subjects, users } = req.body;
    console.log("📩 Incoming Body:", req.body);

    if (!name || !users) {
      return res.status(400).json({ message: "Class name and user ID are required" });
    }

    const newClass = new Class({
      name,
      teacher: Array.isArray(teacher)
        ? teacher.map(t => t._id || t)
        : [],
      students: Array.isArray(students)
        ? students.map(s => s._id || s)
        : [],
      subjects: Array.isArray(subjects)
        ? subjects.map(sub => sub._id || sub)
        : [],
      users
    });

    await newClass.save();

    res.status(201).json({
      message: "✅ Class created successfully",
      class: newClass
    });
  } catch (error) {
    console.error("❌ Error creating class:", error);
    res.status(500).json({
      message: "Internal server error",
      error: error.message
    });
  }
});


// ✅ Get classes by user
classCreationRouter.get('/api/classes/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const classes = await Class.find({ users: id })
      .populate('teacher', '_id name')
      .populate('students', '_id name')
      .populate('subjects', '_id subject');

    res.status(200).json({
      message: "✅ Classes retrieved successfully",
      classes
    });
  } catch (error) {
    console.error("❌ Error retrieving classes:", error);
    res.status(500).json({ message: "Internal server error", error });
  }
});


// ✅ Get class names only
classCreationRouter.get('/api/getClassNames/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const classes = await Class.find({ users: id }, '_id name');
    res.status(200).json({classes,message:"The class is retrieved"});
  } catch (error) {
    console.error("❌ Error retrieving class names:", error);
    res.status(500).json({ message: "Internal server error", error });
  }
});


// ✅ Update a class
classCreationRouter.put("/api/updateclasses/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const newData = req.body;

    const updatedClass = await Class.findByIdAndUpdate(
      id,
      newData,
      { new: true, runValidators: true }
    );

    if (!updatedClass) {
      return res.status(404).json({ message: "Class not found" });
    }

    res.status(200).json({
      message: "✅ Class updated successfully",
      class: updatedClass
    });
  } catch (error) {
    console.error("❌ Error updating class:", error);
    res.status(500).json({ message: "Internal server error", error });
  }
});


// ✅ Delete a class
classCreationRouter.delete('/api/deleteclasses/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const deletedClass = await Class.findByIdAndDelete(id);
    if (!deletedClass) {
      return res.status(404).json({ message: "Class not found" });
    }

    res.status(200).json({
      message: "✅ Class deleted successfully",
      deletedClass
    });
  } catch (error) {
    console.error("❌ Error deleting class:", error);
    res.status(500).json({ message: "Internal server error", error });
  }
});


// ✅ Extra routes for dropdown data
// classCreationRouter.get('/api/getTeachersName/:id', async (req, res) => {
//   try {
//     const { id } = req.params;
//     const teachers = await Teacher.find({ users: id }, '_id name');
//     res.status(200).json(teachers);
//   } catch (error) {
//     console.error("❌ Error fetching teachers:", error);
//     res.status(500).json({ message: "Internal server error", error });
//   }
// });

// classCreationRouter.get('/api/getStudentNames/:id', async (req, res) => {
//   try {
//     const { id } = req.params;
//     const students = await Student.find({ users: id }, '_id name');
//     res.status(200).json(students);
//   } catch (error) {
//     console.error("❌ Error fetching students:", error);
//     res.status(500).json({ message: "Internal server error", error });
//   }
// });

// classCreationRouter.get('/api/getSubjectNames/:id', async (req, res) => {
//   try {
//     const { id } = req.params;
//     const subjects = await Subject.find({ users: id }, '_id subject');
//     res.status(200).json(subjects);
//   } catch (error) {
//     console.error("❌ Error fetching subjects:", error);
//     res.status(500).json({ message: "Internal server error", error });
//   }
// });

export default classCreationRouter;
