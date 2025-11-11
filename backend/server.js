const express = require('express'); 
require("dotenv").config();
const mongoose = require("mongoose");
const app = require("./app");
const uploadRoutes = require('./routes/upload');
const path = require('path');
const groupRoutes = require("./routes/groups");

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/api', uploadRoutes);
app.use("/api/groups", groupRoutes);


// MongoDB Connection
mongoose.connect(process.env.MONGO_URL, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log("✅ MongoDB connected successfully");

  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
})
.catch((err) => {
  console.error("❌ MongoDB connection error:", err);
});
