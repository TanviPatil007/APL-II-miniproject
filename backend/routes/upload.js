const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const User = require("../models/User");

const router = express.Router();

// Ensure uploads folder exists
const uploadsDir = path.join(__dirname, "../uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir);
}

// Multer storage for profile pics and notes
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + "-" + file.originalname;
    cb(null, uniqueName);
  }
});

const upload = multer({ storage });

// ---------------- PROFILE PICTURE UPLOAD ----------------
router.post("/profile-picture/:userId", upload.single("profilePicture"), async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.profilePicture = req.file.filename; // store filename
    await user.save();

    res.json({ message: "Profile picture uploaded", user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Profile picture upload failed" });
  }
});

// ---------------- NOTES UPLOAD ----------------
router.post("/notes/:userId", upload.single("notes"), async (req, res) => {
    console.log("Incoming body:", req.body);
    console.log("Incoming file:", req.file);
  try {
    const { yearOfStudy, department, subject } = req.body;

    if (!yearOfStudy || !department || !subject) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const user = await User.findById(req.params.userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    // Push new note object
    user.notes.push({
      fileName: req.file.filename,
      originalName: req.file.originalname,
      fileUrl: `/uploads/${req.file.filename}`,
      yearOfStudy,
      department,
      subject,
    });

    await user.save();

    res.json({ message: "Notes uploaded successfully", user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Notes upload failed" });
  }
});

// Get all notes
router.get("/notes", async (req, res) => {
  try {
    const users = await User.find({}, "notes fullName"); // Sab users ka notes aur naam lo
    let allNotes = [];

    users.forEach(user => {
      user.notes.forEach(note => {
        allNotes.push({
          ...note.toObject(),
          uploader: user.fullName // Kisne upload kiya
        });
      });
    });

    res.json(allNotes);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch notes" });
  }
});


module.exports = router;
