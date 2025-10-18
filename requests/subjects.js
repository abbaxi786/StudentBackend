import express from 'express';
import Subjects from '../models/subject.model.js';

const subjectRouter = express.Router();

// ✅ CREATE subject
subjectRouter.post('/api/subject', async (req, res) => {
  try {
    const { subject, users } = req.body;

    if (!subject || !users) {
      return res.status(400).json({ message: "Subject name and user are required" });
    }

    // Prevent duplicate subjects for same user
    const existing = await Subjects.findOne({ subject, users });
    if (existing) {
      return res.status(400).json({ message: "This subject already exists for this user" });
    }

    const newSubject = new Subjects({ subject, users });
    await newSubject.save();

    res.status(201).json({
      message: "✅ Subject created successfully",
      subject: newSubject,
    });
  } catch (error) {
    console.error("❌ Error creating subject:", error);
    res.status(500).json({ message: "Internal server error", error: error.message });
  }
});


// ✅ GET subjects for a specific user
subjectRouter.get('/api/subject/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const subjects = await Subjects.find({ users: id })
      .populate('users', '_id username');

    res.status(200).json({
      message: "✅ Subjects retrieved successfully",
      subjects: subjects || [],
    });
  } catch (error) {
    console.error("❌ Error retrieving subjects:", error);
    res.status(500).json({ message: "Internal server error", error });
  }
});


// ✅ GET subject names only (for dropdowns)
subjectRouter.get('/apis/getSubjectNames/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const subjects = await Subjects.find({ users: id }, '_id subject');

    // Always return an array, even if empty
    res.status(200).json({
      message: "✅ Subject names retrieved successfully",
      subjects: subjects || [],
    });
  } catch (error) {
    console.error("❌ Error retrieving subject names:", error);
    res.status(500).json({ message: "Internal server error", error });
  }
});


// ✅ UPDATE subject
subjectRouter.put('/api/updatesubject/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const newData = req.body;

    const updatedSubject = await Subjects.findByIdAndUpdate(id, newData, { new: true });
    if (!updatedSubject) {
      return res.status(404).json({ message: "Subject not found" });
    }

    res.status(200).json({
      message: "✅ Subject updated successfully",
      subject: updatedSubject,
    });
  } catch (error) {
    console.error("❌ Error updating subject:", error);
    res.status(500).json({ message: "Internal server error", error });
  }
});


// ✅ DELETE subject
subjectRouter.delete('/api/deletesubject/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const deletedSubject = await Subjects.findByIdAndDelete(id);

    if (!deletedSubject) {
      return res.status(404).json({ message: "Subject not found" });
    }

    res.status(200).json({
      message: "✅ Subject deleted successfully",
      subject: deletedSubject,
    });
  } catch (error) {
    console.error("❌ Error deleting subject:", error);
    res.status(500).json({ message: "Internal server error", error });
  }
});

export default subjectRouter;
