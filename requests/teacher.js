import express from "express";
import mongoose from "mongoose";
import Teacher from "../models/teacher.model.js";

const teacherRouter = express.Router();

/* =============================
   ✅ CREATE A NEW TEACHER
============================= */
teacherRouter.post("/api/teacher", async (req, res) => {
  try {
    const { name, email, Qualification, user, image } = req.body;

    if (!name || !email || !Qualification || !user) {
      return res.status(400).json({
        message: "Name, email, qualification, and user are required",
      });
    }

    // Prevent duplicate teacher for same user
    const existing = await Teacher.findOne({ name, user });
    if (existing) {
      return res
        .status(400)
        .json({ message: "This teacher already exists for this user" });
    }

    const newTeacher = new Teacher({
      name,
      email,
      Qualification,
      user,
      image: image || "https://via.placeholder.com/150",
    });

    await newTeacher.save();

    res.status(201).json({
      message: "✅ Teacher added successfully",
      teacher: newTeacher,
    });
  } catch (error) {
    console.error("❌ Error adding teacher:", error);
    res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
});

/* =============================
   ✅ GET ALL TEACHERS FOR A USER
============================= */
teacherRouter.get("/api/getteacher/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // Ensure id is treated as ObjectId for matching
    const teachers = await Teacher.find({
      user: id,
    }).populate("user", "_id username");

    res.status(200).json({
      message: "✅ Teachers retrieved successfully",
      teachers: teachers || [],
    });
  } catch (error) {
    console.error("❌ Error retrieving teachers:", error);
    res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
});

/* =============================
   ✅ GET ONLY TEACHER NAMES (Dropdown use)
============================= */
teacherRouter.get("/apis/getTeachersName/:id", async (req, res) => {
  try {
    const { id } = req.params;
    console.log("Fetching teacher names for user:", id);

    // Only fetch teacher _id and name fields for the given user
    const teachers = await Teacher.find(
      { user: id },
      {_id:1,name: 1 }
    );

    res.status(200).json({
    //   message: "✅ Teacher names retrieved successfully",
      teachers: teachers
    });
  } catch (error) {
    console.error("❌ Error retrieving teacher names:", error);
    res.status(500).json({
      message: "Internal server error X",
      error: error.message,
    });
  }
});

/* =============================
   ✅ UPDATE TEACHER
============================= */
teacherRouter.put("/api/teacherupdate/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const newData = req.body;

    const updatedTeacher = await Teacher.findByIdAndUpdate(id, newData, {
      new: true,
      runValidators: true,
    });

    if (!updatedTeacher) {
      return res.status(404).json({ message: "Teacher not found" });
    }

    res.status(200).json({
      message: "✅ Teacher updated successfully",
      teacher: updatedTeacher,
    });
  } catch (error) {
    console.error("❌ Error updating teacher:", error);
    res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
});

/* =============================
   ✅ DELETE TEACHER
============================= */
teacherRouter.delete("/api/popteacher/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deletedTeacher = await Teacher.findByIdAndDelete(id);

    if (!deletedTeacher) {
      return res.status(404).json({ message: "Teacher not found" });
    }

    res.status(200).json({
      message: "✅ Teacher deleted successfully",
      teacher: deletedTeacher,
    });
  } catch (error) {
    console.error("❌ Error deleting teacher:", error);
    res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
});

export default teacherRouter;
