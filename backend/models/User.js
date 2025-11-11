const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  department: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  isSenior: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  profilePicture: {
    type: String, // URL or path to the uploaded image
    default: ''
  },
 notes: [
  {
    fileName: String,       // stored filename in /uploads
    originalName: String,   // original uploaded file name
    fileUrl: String,        // path for access
    yearOfStudy: String,
    department: String,
    subject: String,
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }
]
});

module.exports = mongoose.model("User", userSchema);
// This code defines a Mongoose schema for a User model with fields for full name, email, department, password, senior status, and creation date. It exports the User model for use in other parts of the application.