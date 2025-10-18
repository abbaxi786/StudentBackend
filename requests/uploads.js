import express from "express";
import dotenv from "dotenv";
import multer from "multer";
import fs from "fs";
import { v2 as cloudinary } from "cloudinary";

dotenv.config();

// ✅ Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.api_key,
  api_secret: process.env.api_secret,
  secure: true,
});

const uploadRouter = express.Router();

// ✅ Multer middleware (store file temporarily)
const upload = multer({ dest: "uploads/" });

// ✅ Upload image file to Cloudinary
uploadRouter.post("/api/upload", upload.single("image"), async (req, res) => {
  try {
    // Ensure file exists
    if (!req.file) {
      return res.status(400).json({ error: "No image file uploaded" });
    }

    // ✅ Upload to Cloudinary from local temp path
    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: "student_images",
    });

    // ✅ Delete temp file after upload
    fs.unlinkSync(req.file.path);

    // ✅ Return Cloudinary image URL
    res.status(200).json({ url: result.secure_url });
  } catch (error) {
    console.error("❌ Cloudinary upload error:", error);
    res
      .status(500)
      .json({ error: "Failed to upload image", details: error.message });
  }
});

export default uploadRouter;
